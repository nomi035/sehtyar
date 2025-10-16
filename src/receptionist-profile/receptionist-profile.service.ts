import { Injectable } from '@nestjs/common';
import { CreateReceptionistProfileDto } from './dto/create-receptionist-profile.dto';
import { UpdateReceptionistProfileDto } from './dto/update-receptionist-profile.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { ReceptionistProfile } from './entities/receptionist-profile.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ReceptionistProfileService {
  @InjectRepository(ReceptionistProfile) private receptionistProfileRepository: Repository<ReceptionistProfile>
  create(createReceptionistProfileDto: CreateReceptionistProfileDto) {
    return this.receptionistProfileRepository.save(createReceptionistProfileDto);
  }
  
  findAll() {
    return this.receptionistProfileRepository.find({relations:['user']});
  }

  findOne(id: number) {
    return this.receptionistProfileRepository.findOne({ where: { id },relations:["user"] });
  }

  update(id: number, updateReceptionistProfileDto: UpdateReceptionistProfileDto) {
    return this.receptionistProfileRepository.update(id, updateReceptionistProfileDto);
  }

  remove(id: number) {
    return this.receptionistProfileRepository.delete(id);
  }
}
