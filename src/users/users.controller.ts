import { Controller, Get, Post, Body, Patch, Param, Delete, HttpException, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { identity } from 'rxjs';
import { UserRole } from './enum/user.enum';
import { JwtAuthGuard } from 'src/auth/guards/auth.guards';
import { ApiBearerAuth } from '@nestjs/swagger';
import { currentUser } from 'src/decorators/currentUser';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) { }

  @Post()
  async create(@Body() createUserDto: CreateUserDto) {
    const userExist = await this.usersService.findOneByEmail(createUserDto.email);
    console.log("i am user", userExist)
    if (userExist) {
      throw new HttpException('User already exists', 400);
    }
    return this.usersService.create(createUserDto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post('/created/By')
  async createdByDoctor(@Body() createUserDto: CreateUserDto,@currentUser() user:any) {
    const userExist = await this.usersService.findOneByEmail(createUserDto.email);
    console.log("i am user", userExist)
    if (userExist) {
      throw new HttpException('User already exists', 400);
    }
    return this.usersService.create({ ...createUserDto, role: UserRole.PATIENT,createdBy:user.userId });
  }

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(+id, updateUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }
}
