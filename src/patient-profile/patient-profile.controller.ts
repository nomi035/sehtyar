import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpException,
} from '@nestjs/common';
import { PatientProfileService } from './patient-profile.service';
import { UpdatePatientProfileDto } from './dto/update-patient-profile.dto';
import { ApiBody } from '@nestjs/swagger';
import { UsersService } from 'src/users/users.service';
import { CreatePatientProfileDto } from './dto/create-patient-profile.dto';
import { CreatePatientWithUserDto } from './dto/create-pateint-with-user.dto';
import { DataSource } from 'typeorm';

@Controller('patient-profile')
export class PatientProfileController {
  constructor(
    private readonly patientProfileService: PatientProfileService,
    private readonly userService: UsersService,
    private readonly dataSource: DataSource
  ) {}
@Post()
@ApiBody({ type: CreatePatientWithUserDto })
async create(@Body() createPatientWithUserDto: CreatePatientWithUserDto) {
  const queryRunner = this.dataSource.createQueryRunner();

  await queryRunner.connect();
  await queryRunner.startTransaction();
  const userExist = await this.userService.findOneByEmail(createPatientWithUserDto.user.email);
  if (userExist) {
    throw new HttpException('User already exists', 400);
  }
  try {
    const user = await this.userService.create(createPatientWithUserDto.user);
    const patientProfile = await this.patientProfileService.create({
      ...createPatientWithUserDto.patientProfile,
      userId: user.id,
    });
    await queryRunner.commitTransaction();
    return patientProfile;
  } catch (error) {
    await queryRunner.rollbackTransaction();
    throw error;
  } finally {
    await queryRunner.release();
  }
}


  @Get()
  findAll() {
    return this.patientProfileService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.patientProfileService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updatePatientProfileDto: UpdatePatientProfileDto,
  ) {
    return this.patientProfileService.update(+id, updatePatientProfileDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.patientProfileService.remove(+id);
  }
}
