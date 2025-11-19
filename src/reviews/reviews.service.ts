import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { Review } from './entities/review.entity';
import { DoctorProfile } from 'src/doctor-profile/entities/doctor-profile.entity';
import { PatientProfile } from 'src/patient-profile/entities/patient-profile.entity';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private readonly reviewRepository: Repository<Review>,

    @InjectRepository(DoctorProfile)
    private readonly doctorRepository: Repository<DoctorProfile>,

    @InjectRepository(PatientProfile)
    private readonly patientRepository: Repository<PatientProfile>,
  ) {}

  async create(createReviewDto: CreateReviewDto, user: any) {
    const patient = await this.patientRepository.findOne({
      where: { userId: user.id },
    });
    const doctor = await this.doctorRepository.findOne({
      where: { id: createReviewDto.doctorId },
    });

    if (!patient || !doctor) return null;

    const review = this.reviewRepository.create({
      ...createReviewDto,
      patient,
      doctor,
    });

    return this.reviewRepository.save(review);
  }

  findAll() {
    return this.reviewRepository.find({ relations: ['patient', 'doctor'] });
  }

  findOne(id: number) {
    return this.reviewRepository.findOne({
      where: { id },
      relations: ['patient', 'doctor'],
    });
  }

  update(id: number, updateReviewDto: UpdateReviewDto) {
    return this.reviewRepository.update(id, updateReviewDto);
  }

  remove(id: number) {
    return this.reviewRepository.delete(id);
  }
  findByDoctor(doctorId: number) {
    return this.reviewRepository.find({
      where: { doctorId },
      relations: ['patient.user', 'doctor'],
    });
  } 
}
