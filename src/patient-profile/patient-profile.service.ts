import { Injectable } from '@nestjs/common';
import { CreatePatientProfileDto } from './dto/create-patient-profile.dto';
import { UpdatePatientProfileDto } from './dto/update-patient-profile.dto';
import { PatientProfile } from './entities/patient-profile.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class PatientProfileService {
  constructor(
    @InjectRepository(PatientProfile)
    private readonly patientProfileRepository: Repository<PatientProfile>,
  ) {}
  async create(createPatientProfileDto: CreatePatientProfileDto) {
    return this.patientProfileRepository.save(createPatientProfileDto);
  }

  findAll() {
    return this.patientProfileRepository.find();
  }

  findOne(id: number) {
    return this.patientProfileRepository.find({ where: { userId :id}, relations: ["user"] });
  }

  update(id: number, updatePatientProfileDto: UpdatePatientProfileDto) {
    return this.patientProfileRepository.update(id, updatePatientProfileDto);
  }

  remove(id: number) {
    return this.patientProfileRepository.delete(id);
  }
}
