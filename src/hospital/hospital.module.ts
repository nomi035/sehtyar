import { Module } from '@nestjs/common';
import { HospitalService } from './hospital.service';
import { HospitalController } from './hospital.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Hospital } from './entities/hospital.entity';
import { DoctorProfileModule } from 'src/doctor-profile/doctor-profile.module';

@Module({
  controllers: [HospitalController],
  providers: [HospitalService],
  exports:[HospitalService],
  imports:[TypeOrmModule.forFeature([Hospital]),DoctorProfileModule],
})
export class HospitalModule {}
