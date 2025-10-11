import { Injectable } from '@nestjs/common';
import { CreatePatientProfileDto } from './dto/create-patient-profile.dto';
import { UpdatePatientProfileDto } from './dto/update-patient-profile.dto';

@Injectable()
export class PatientProfileService {
  create(createPatientProfileDto: CreatePatientProfileDto) {
    return 'This action adds a new patientProfile';
  }

  findAll() {
    return `This action returns all patientProfile`;
  }

  findOne(id: number) {
    return `This action returns a #${id} patientProfile`;
  }

  update(id: number, updatePatientProfileDto: UpdatePatientProfileDto) {
    return `This action updates a #${id} patientProfile`;
  }

  remove(id: number) {
    return `This action removes a #${id} patientProfile`;
  }
}
