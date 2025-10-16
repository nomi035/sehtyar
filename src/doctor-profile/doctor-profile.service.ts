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
 async create(createDoctorProfileDto: CreateDoctorProfileDto) {
  
  return await this.doctorProfileRepository.save(createDoctorProfileDto);
}

  findAll() {
    return this.doctorProfileRepository.find({ relations: ['user'] });
  }

  findOne(id: number) {
    return this.doctorProfileRepository.findOne({ where: { id }, relations: ["user"] });
  }

  async findDoctorByUserId(userId: number):Promise<DoctorProfile >{

    const doctor= await this.doctorProfileRepository.findOne({
      where:{
        userId
      }
    })
        return doctor!
    
  }
  update(id: number, updateDoctorProfileDto: UpdateDoctorProfileDto) {
    return this.doctorProfileRepository.update(id, updateDoctorProfileDto);
  }

  remove(id: number) {
    return this.doctorProfileRepository.delete(id);
  }
}
