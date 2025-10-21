import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReviewsService } from './reviews.service';
import { ReviewsController } from './reviews.controller';
import { Review } from './entities/review.entity';
import { PatientProfile } from 'src/patient-profile/entities/patient-profile.entity';
import { DoctorProfile } from "src/doctor-profile/entities/doctor-profile.entity";
@Module({
  imports: [TypeOrmModule.forFeature([Review, PatientProfile,DoctorProfile])],
  controllers: [ReviewsController],
  providers: [ReviewsService],
  exports: [TypeOrmModule], 
})
export class ReviewsModule {}
