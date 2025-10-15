import { Controller, Get, Post, Body, Patch, Param, Delete, HttpException } from '@nestjs/common';
import { ReceptionistProfileService } from './receptionist-profile.service';
import { UpdateReceptionistProfileDto } from './dto/update-receptionist-profile.dto';
import { CreateReceptionistWithUserDto } from './dto/create-receptionist-with-user.dto';
import { UsersService } from 'src/users/users.service';
import { DataSource } from 'typeorm';

@Controller('receptionist-profile')
export class ReceptionistProfileController {
  constructor(private readonly receptionistProfileService: ReceptionistProfileService,
     private readonly userService: UsersService,
     private readonly dataSource: DataSource
  ) {}

  @Post()
  async create(@Body() createReceptionistWithUserProfileDto: CreateReceptionistWithUserDto) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {

    const userExist = await this.userService.findOneByEmail(createReceptionistWithUserProfileDto.user.email);
    if (userExist) {
      throw new HttpException('User already exists',400);
    }
    const user = await this.userService.create(createReceptionistWithUserProfileDto.user);
    
    const receptionistPrfile =  this.receptionistProfileService.create({
      ...createReceptionistWithUserProfileDto.receptionistProfile,
      userId:user.id
    });
      await queryRunner.commitTransaction();
      return receptionistPrfile;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  @Get()
  findAll() {
    return this.receptionistProfileService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.receptionistProfileService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateReceptionistProfileDto: UpdateReceptionistProfileDto) {
    return this.receptionistProfileService.update(+id, updateReceptionistProfileDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.receptionistProfileService.remove(+id);
  }
}
