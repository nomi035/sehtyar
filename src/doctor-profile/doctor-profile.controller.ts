import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  NotFoundException,
} from '@nestjs/common';
import { DoctorProfileService } from './doctor-profile.service';
import { CreateDoctorProfileDto } from './dto/create-doctor-profile.dto';
import { UpdateDoctorProfileDto } from './dto/update-doctor-profile.dto';
import { UsersService } from 'src/users/users.service';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { CreateDoctorWithUserDto } from './dto/create-doctor-with-user.dto';
import { ApiBody } from '@nestjs/swagger';
import { DataSource } from 'typeorm';

@Controller('doctor-profile')
export class DoctorProfileController {
  constructor(
    private readonly userService: UsersService,
    private readonly doctorProfileService: DoctorProfileService,
    private readonly dataSource: DataSource
  ) {}

@Post()
@ApiBody({ type: CreateDoctorWithUserDto })
async create(@Body() createDoctorWithUserDto: CreateDoctorWithUserDto) {
  const queryRunner = this.dataSource.createQueryRunner();
  await queryRunner.connect();
  await queryRunner.startTransaction();
  const userExist = await this.userService.findOneByEmail(createDoctorWithUserDto.user.email);
  if (userExist) {
    throw new NotFoundException('User already exists');
  }

  try {
    const user = await this.userService.create(createDoctorWithUserDto.user);
    const doctorProfile = await this.doctorProfileService.create({
      ...createDoctorWithUserDto.doctorProfile,
      userId: user.id,
    });
    await queryRunner.commitTransaction();
    return doctorProfile;

  } catch (error) {
    await queryRunner.rollbackTransaction();
    throw error;
  } finally {
    await queryRunner.release();
  }
}

  @Get()
  findAll() {
    return this.doctorProfileService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.doctorProfileService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: number,
    @Body() updateDoctorProfileDto: UpdateDoctorProfileDto,
  ) {
    return this.doctorProfileService.update(+id, updateDoctorProfileDto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.doctorProfileService.remove(+id);
  }
}
