import { Module } from '@nestjs/common';
import { HospitalService } from './hospital.service';
import { HospitalController } from './hospital.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Hospital } from './entities/hospital.entity';

@Module({
  controllers: [HospitalController],
  providers: [HospitalService],
  exports:[HospitalService],
  imports:[TypeOrmModule.forFeature([Hospital])],
})
export class HospitalModule {}
