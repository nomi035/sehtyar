import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AvailabilityService } from './availability.service';
import { CreateAvailabilityDto } from './dto/create-availability.dto';
import { UpdateAvailabilityDto } from './dto/update-availability.dto';
import { currentUser } from 'src/decorators/currentUser';
import { DoctorProfileService } from 'src/doctor-profile/doctor-profile.service';

@Controller('availability')
export class AvailabilityController {
  constructor(private readonly availabilityService: AvailabilityService,
    private readonly doctorService:DoctorProfileService
  ) {}

  @Post()
  async create(@Body() createAvailabilityDto: CreateAvailabilityDto,@currentUser()user:any) {
    const doctor=await this.doctorService.findDoctorByUserId(user.userId)
    return this.availabilityService.create({...createAvailabilityDto,doctorId:doctor.id});
  }

  @Get()
  findAll() {
    return this.availabilityService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.availabilityService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAvailabilityDto: UpdateAvailabilityDto) {
    return this.availabilityService.update(+id, updateAvailabilityDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.availabilityService.remove(+id);
  }
}
