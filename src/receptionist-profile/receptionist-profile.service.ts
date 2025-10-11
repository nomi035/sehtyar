import { Injectable } from '@nestjs/common';
import { CreateReceptionistProfileDto } from './dto/create-receptionist-profile.dto';
import { UpdateReceptionistProfileDto } from './dto/update-receptionist-profile.dto';

@Injectable()
export class ReceptionistProfileService {
  create(createReceptionistProfileDto: CreateReceptionistProfileDto) {
    return 'This action adds a new receptionistProfile';
  }

  findAll() {
    return `This action returns all receptionistProfile`;
  }

  findOne(id: number) {
    return `This action returns a #${id} receptionistProfile`;
  }

  update(id: number, updateReceptionistProfileDto: UpdateReceptionistProfileDto) {
    return `This action updates a #${id} receptionistProfile`;
  }

  remove(id: number) {
    return `This action removes a #${id} receptionistProfile`;
  }
}
