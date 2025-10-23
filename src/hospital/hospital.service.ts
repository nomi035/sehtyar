import { Injectable } from '@nestjs/common';
import { CreateHospitalDto } from './dto/create-hospital.dto';
import { UpdateHospitalDto } from './dto/update-hospital.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Hospital } from './entities/hospital.entity';
import { Repository } from 'typeorm';

@Injectable()
export class HospitalService {
  constructor(
    @InjectRepository(Hospital)
    private readonly hospitalRepository: Repository<Hospital>,
  ) {}
  create(createHospitalDto: CreateHospitalDto) {

    return this.hospitalRepository.save(createHospitalDto);
  }

  findByDoctor(id:number){
    return this.hospitalRepository.find({
      where:{
        doctorId:id
      }
    })

  }

  findAll() {
    return this.hospitalRepository.find();
  }

  findOne(id: number) {
    return this.hospitalRepository.findOne({
      where:{
        id
      }
    })
  }

  update(id: number, updateHospitalDto: UpdateHospitalDto) {
    return this.hospitalRepository.update(id, updateHospitalDto);
  }

  remove(id: number) {
    return this.hospitalRepository.delete(id);
  }
}
