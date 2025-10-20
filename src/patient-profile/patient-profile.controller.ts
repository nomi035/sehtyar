import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpException,
  UseInterceptors,
  UploadedFiles,
  UploadedFile,
} from '@nestjs/common';
import { PatientProfileService } from './patient-profile.service';
import { UpdatePatientProfileDto } from './dto/update-patient-profile.dto';
import { ApiBody } from '@nestjs/swagger';
import { UsersService } from 'src/users/users.service';
import { CreatePatientProfileDto } from './dto/create-patient-profile.dto';
import { DataSource } from 'typeorm';
import { FileService } from 'src/file-upload/file-upload.service';
import {
  FileFieldsInterceptor,
  FileInterceptor,
} from '@nestjs/platform-express';

@Controller('patient-profile')
export class PatientProfileController {
  constructor(
    private readonly patientProfileService: PatientProfileService,
    private readonly userService: UsersService,
    private readonly fileService: FileService,
  ) {}

  @UseInterceptors(FileInterceptor('profilePic'))
  @Post()
  async create(
    @UploadedFile() file: Express.Multer.File,

    @Body() createPatientWithUserDto: CreatePatientProfileDto,
  ) {
    if (file) {
      createPatientWithUserDto.profilePic = await this.fileService.upload(
        file.buffer,
        file.originalname,
      );
    }

    return await this.patientProfileService.create(createPatientWithUserDto);
  }

  @Get()
  findAll() {
    return this.patientProfileService.findAll();
  }

  @Get('/:id')
  async findOne(@Param('id') id: string) {
    return this.patientProfileService.findOne(+id);
  }

  @UseInterceptors(FileInterceptor('profilePic'))
  @Patch(':id')
  async update(
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
    @Body() updatePatientProfileDto: UpdatePatientProfileDto,
  ) {
    if (file) {
      updatePatientProfileDto.profilePic = await this.fileService.upload(
        file.buffer,
        file.originalname,
      );
    }

    return this.patientProfileService.update(+id, updatePatientProfileDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const patient = await this.patientProfileService.findOne(+id);

    if (patient?.profilePic) {
      const key = patient.profilePic.split('/').pop();
      await this.fileService.remove(key!);
    }

    return this.patientProfileService.remove(+id);
  }
}
