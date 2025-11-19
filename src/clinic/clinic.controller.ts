import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ClinicService } from './clinic.service';
import { CreateClinicDto } from './dto/create-clinic.dto';
import { UpdateClinicDto } from './dto/update-clinic.dto';
import { UsersService } from 'src/users/users.service';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { UserRole } from 'src/users/enum/user.enum';

@Controller('clinic')
export class ClinicController {
  constructor(private readonly clinicService: ClinicService,
    private readonly userService: UsersService
  ) {}

  @Post()
  async create(@Body() createClinicDto: CreateClinicDto) {
    let createUserDto:CreateUserDto={
      email:createClinicDto.email,
      password:createClinicDto.password,
      role:UserRole.CLINIC,
      fullName:createClinicDto.name
      
    }
    const clinic =await this.clinicService.create(createClinicDto);
    createUserDto.clinicId=clinic.id;
    const user=await this.userService.create(createUserDto)
    return {clinic,user};
    
  }

  @Get()
  findAll() {
    return this.clinicService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.clinicService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateClinicDto: UpdateClinicDto) {
    return this.clinicService.update(+id, updateClinicDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.clinicService.remove(+id);
  }
}
