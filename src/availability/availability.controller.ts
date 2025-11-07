import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Query } from '@nestjs/common';
import { AvailabilityService } from './availability.service';
import { CreateAvailabilityDto } from './dto/create-availability.dto';
import { UpdateAvailabilityDto } from './dto/update-availability.dto';
import {ToggleDayAvailabilityDto} from './dto/toggle-day-availability.dto';
import { currentUser } from 'src/decorators/currentUser';
import { DoctorProfileService } from 'src/doctor-profile/doctor-profile.service';
import { JwtAuthGuard } from 'src/auth/guards/auth.guards';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AvailabilityType } from './availability.enum'

@Controller('availability')
export class AvailabilityController {
  constructor(private readonly availabilityService: AvailabilityService,
    private readonly doctorService:DoctorProfileService
  ) {}

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  async create(@Body() createAvailabilityDto: CreateAvailabilityDto[],@currentUser()user:any) {
    const doctor=await this.doctorService.findDoctorByUserId(user.userId)
     const availabilitiesWithDoctor = createAvailabilityDto.map(dto => ({
    ...dto,
    doctorId: doctor.id,
  }));
    return this.availabilityService.create(availabilitiesWithDoctor);
  }

  @Get()
  findAll(@Query('availabilityType') availabilityType?: string,@Query('doctorId') doctorId?:number) {
    const type = availabilityType as AvailabilityType | undefined;
    
    return this.availabilityService.findAll(type,doctorId);
  }


  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.availabilityService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAvailabilityDto: UpdateAvailabilityDto) {
    return this.availabilityService.update(+id, updateAvailabilityDto);
  }
@Patch('toggle/day')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
async toggleDayAvailability(
  @Body() body: ToggleDayAvailabilityDto,
  @currentUser() user: any
) {
  const doctor = await this.doctorService.findDoctorByUserId(user.userId);
  return this.availabilityService.toggleDayAvailability(doctor.id, body.dayOfWeek, body.isActive);
}
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.availabilityService.remove(+id);
  }
  
}
