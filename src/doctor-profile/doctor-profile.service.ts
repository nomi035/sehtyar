import { Injectable } from '@nestjs/common';
import { CreateDoctorProfileDto } from './dto/create-doctor-profile.dto';
import { UpdateDoctorProfileDto } from './dto/update-doctor-profile.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { DoctorProfile } from './entities/doctor-profile.entity';
import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';

@Injectable()
export class DoctorProfileService {
  constructor(@InjectRepository(DoctorProfile) private doctorProfileRepository: Repository<DoctorProfile>,
  ) {}
 async create(createDoctorProfileDto: CreateDoctorProfileDto, user: User) {
  const doctorProfile = this.doctorProfileRepository.create({
    ...createDoctorProfileDto,
    user,
  });
  return await this.doctorProfileRepository.save(doctorProfile);
}

  findAll() {
    return this.doctorProfileRepository.find({ relations: ['user'] });
  }

  findOne(id: number) {
    return this.doctorProfileRepository.findOne({ where: { id } });
  }

  update(id: number, updateDoctorProfileDto: UpdateDoctorProfileDto) {
    return this.doctorProfileRepository.update(id, updateDoctorProfileDto);
  }

  remove(id: number) {
    return this.doctorProfileRepository.delete(id);
  }
}
