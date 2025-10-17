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

async findAll(availabilityType?: AvailabilityType) {
  const where: any = { isActive: true }; 

  if (availabilityType) {
    where.availabilityType = availabilityType;
  }

  return this.availabilityRepository.find({ where });
}


  async findOne(id: number) {
    return this.availabilityRepository.findOneBy({ id });
  }

  async update(id: number, updateAvailabilityDto: UpdateAvailabilityDto) {
    await this.availabilityRepository.update(id, updateAvailabilityDto);
    return this.findOne(id);
  }

  async remove(id: number) {
   return await this.availabilityRepository.delete(id);
    
  }


}
