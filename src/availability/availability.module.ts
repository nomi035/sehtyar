import { Module } from '@nestjs/common';
import { AvailabilityService } from './availability.service';
import { AvailabilityController } from './availability.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Availability } from './entities/availability.entity';
import { DoctorProfileModule } from 'src/doctor-profile/doctor-profile.module';

@Module({
  imports: [TypeOrmModule.forFeature([Availability]),DoctorProfileModule],
  controllers: [AvailabilityController],
  providers: [AvailabilityService],
})
  export class AvailabilityModule {}
