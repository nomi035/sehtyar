import { Injectable } from '@nestjs/common';
import { CreatePreviousHistoryDto } from './dto/create-previous-history.dto';
import { UpdatePreviousHistoryDto } from './dto/update-previous-history.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { PreviousMedicalHistory } from './entities/previous-history.entity';
import { Repository } from 'typeorm';

@Injectable()

export class PreviousHistoryService {
  constructor(
    @InjectRepository(PreviousMedicalHistory) private readonly previousHistoryRepository: Repository<PreviousMedicalHistory>,
  ) {}
  create(createPreviousHistoryDto: CreatePreviousHistoryDto) {
    return this.previousHistoryRepository.save(createPreviousHistoryDto);
  }

  findAll() {
    return this.previousHistoryRepository.find();
  }

  findOne(id: number) {
    return this.previousHistoryRepository.findOne({ where: { id } });
  }

  update(id: number, updatePreviousHistoryDto: UpdatePreviousHistoryDto) {
    return this.previousHistoryRepository.update(id, updatePreviousHistoryDto);
  }

  remove(id: number) {
    return this.previousHistoryRepository.delete(id);
  }
}
