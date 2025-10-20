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
import { DataSource } from 'typeorm';

@Controller('patient-profile')
export class PatientProfileController {
  constructor(
    private readonly patientProfileService: PatientProfileService,
    private readonly userService: UsersService,
    private readonly dataSource: DataSource
  ) {}
@Post()
async create(@Body() createPatientWithUserDto:CreatePatientProfileDto) {
  return await this.patientProfileService.create(createPatientWithUserDto);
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
