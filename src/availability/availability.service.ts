import { Injectable } from '@nestjs/common';
import { CreateAvailabilityDto } from './dto/create-availability.dto';
import { UpdateAvailabilityDto } from './dto/update-availability.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Availability } from './entities/availability.entity';
import { Repository } from 'typeorm';
import { AvailabilityType } from './availability.enum';

@Injectable()
export class AvailabilityService {
  constructor(
    @InjectRepository(Availability) private availabilityRepository: Repository<Availability>,
  ) {}
  async create(createAvailabilityDto: CreateAvailabilityDto[]) {
    return this.availabilityRepository.save(createAvailabilityDto);
  }

async findAll(availabilityType?: AvailabilityType,doctorId?:string) {
  const where: any = { }; 

  if (availabilityType) {
    where.availabilityType = availabilityType;
  }
if(doctorId){
  where.doctorId=doctorId;
}
  return this.availabilityRepository.find({
    where,
    relations: [
      'hospital',
      'doctor.reviews', 
    ],
    order: { dayOfWeek: 'ASC' },
  });
}

async findOne(id: number) {
  return this.availabilityRepository.findOne({
    where: { id },
    relations: ['hospital','doctor.reviews'], 
  });
}

  async update(id: number, updateAvailabilityDto: UpdateAvailabilityDto) {
    await this.availabilityRepository.update(id, updateAvailabilityDto);
    return this.findOne(id);
  }
async toggleDayAvailability(doctorId:number,dayOfWeek:string,isActive:boolean){
  await this.availabilityRepository.update(
    { doctorId, dayOfWeek },
    {isActive}
  );
  return this.availabilityRepository.find({where:{doctorId},order:{dayOfWeek:"ASC"}});
}
  async remove(id: number) {
   return await this.availabilityRepository.delete(id);
    
  }


}
