import { Injectable } from '@nestjs/common';
import { CreateDoctorProfileDto } from './dto/create-doctor-profile.dto';
import { UpdateDoctorProfileDto } from './dto/update-doctor-profile.dto';
import {FilterDoctorDto} from './dto/filter-doctor.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { DoctorProfile } from './entities/doctor-profile.entity';

import { Repository } from 'typeorm';
import { User } from 'src/users/entities/user.entity';
import { hostname } from 'os';
import { UserRole } from 'src/users/enum/user.enum';

@Injectable()
export class DoctorProfileService {
  constructor(@InjectRepository(DoctorProfile) private doctorProfileRepository: Repository<DoctorProfile>,
  ) {}
 async create(createDoctorProfileDto: CreateDoctorProfileDto) {
  
  return await this.doctorProfileRepository.save(createDoctorProfileDto);
}

 async findAll() {
  const doctors = await this.doctorProfileRepository.find({
    relations: ['user', 'reviews', 'reviews.patient',],
  });
  return doctors.map((doctor) => ({
    ...doctor,
    reviewCount: doctor.reviews ? doctor.reviews.length : 0,
  }));
}
async findAllByClinic(id:number) {
  const doctors = await this.doctorProfileRepository.find({
    where:{user:{
      clinicId:id}},
    relations: ['user', 'reviews', 'reviews.patient',],
  });
  return doctors.map((doctor) => ({
    ...doctor,
    reviewCount: doctor.reviews ? doctor.reviews.length : 0,
  }));
}

 async findOne(id: number) {
  const doctor = await this.doctorProfileRepository.findOne({
    where: { id },
    relations: ['user', 'reviews', 'reviews.patient','availabilities'],
  });

  if (!doctor) return null;

  return {
    ...doctor,
    hospitals:undefined,
    reviewCount: doctor.reviews ? doctor.reviews.length : 0,
  };
}

  async findDoctorByUserId(userId: number):Promise<DoctorProfile >{

    const doctor= await this.doctorProfileRepository.findOne({
      where:{
        userId
      }
    })
        return doctor!
    
  }
   async findDoctorWithReceptionist(userId: number){

    const doctor= await this.doctorProfileRepository.findOne({
      where:{
        userId
      },
      relations:['receptionist']
    })
    if(doctor){
        return doctor.receptionist 
    }
        
    
  }
 async filterBySplecialization({ specialization, city }: FilterDoctorDto) {
  const query = this.doctorProfileRepository
    .createQueryBuilder('doctor')
    .leftJoinAndSelect('doctor.user', 'user')
    .leftJoinAndSelect('doctor.reviews', 'reviews')
    .leftJoinAndSelect('reviews.patient', 'patient')
    .leftJoinAndSelect('doctor.availabilities', 'availabilities')
   

  if (specialization) {
    query.andWhere(`:specialization ILIKE ANY(doctor.primarySpecialization)`, { specialization });
  }

  if (city) {
    query.andWhere('LOWER(user.city) = LOWER(:city)', { city });
  }

  const doctors = await query.getMany();

  return doctors.map((doctor) => ({
    ...doctor,
    // remove the top-level hospitals array

    reviewCount: doctor.reviews ? doctor.reviews.length : 0,
  }));
}
  update(id: number, updateDoctorProfileDto: UpdateDoctorProfileDto) {
    return this.doctorProfileRepository.update(id, updateDoctorProfileDto);
  }

  remove(id: number) {
    return this.doctorProfileRepository.delete(id);
  }
  async findAllIndividualDoctors(){
    return this.doctorProfileRepository.find({
      where:{
        user:{
          role:UserRole.INDIVIDUALDOCTOR
        }
      },
      relations:['user']
    })
}
}
