import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { HospitalService } from './hospital.service';
import { CreateHospitalDto } from './dto/create-hospital.dto';
import { UpdateHospitalDto } from './dto/update-hospital.dto';
import { JwtAuthGuard } from 'src/auth/guards/auth.guards';
import { ApiBearerAuth } from '@nestjs/swagger';
import { currentUser } from 'src/decorators/currentUser';
import { DoctorProfileService } from 'src/doctor-profile/doctor-profile.service';

@Controller('hospital')
export class HospitalController {
  constructor(private readonly hospitalService: HospitalService,
    private readonly doctorService: DoctorProfileService
  ) {}

  @Post()
  create(@Body() createHospitalDto: CreateHospitalDto) {
    return this.hospitalService.create(createHospitalDto);
  }

  @ApiBearerAuth()
   @Post('/by/doctor')
   @UseGuards(JwtAuthGuard)
  async createdByDoctor(@Body() createHospitalDto: CreateHospitalDto,@currentUser()user:any) {
    const doctor=await this.doctorService.findDoctorByUserId(user.userId)
    return this.hospitalService.create({...createHospitalDto,doctorId:doctor.id});
  }

  @Get('doctor/:doctorId')
  async findByDoctor(@Param('doctorId') doctorId: string) {
    return this.hospitalService.findByDoctor(+doctorId);
  }
  

  @Get()
  findAll() {
    return this.hospitalService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.hospitalService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateHospitalDto: UpdateHospitalDto) {
    return this.hospitalService.update(+id, updateHospitalDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.hospitalService.remove(+id);
  }
}
