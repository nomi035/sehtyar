import { Injectable } from '@nestjs/common';
import { CreateClinicDto } from './dto/create-clinic.dto';
import { UpdateClinicDto } from './dto/update-clinic.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Clinic } from './entities/clinic.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ClinicService {
  constructor(@InjectRepository(Clinic) private clinicRepository:Repository<Clinic>) {

  }
  create(createClinicDto: CreateClinicDto) {
    return this.clinicRepository.save(createClinicDto);
  }

  findAll() {
    return this.clinicRepository.find();
  }

  findOne(id: number) {
    return this.clinicRepository.findOneBy({id});
  }

  update(id: number, updateClinicDto: UpdateClinicDto) {
    return this.clinicRepository.update(id, updateClinicDto);
  }

  remove(id: number) {
    return this.clinicRepository.delete(id);
  }
}
