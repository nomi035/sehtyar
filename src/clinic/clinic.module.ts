import { Module } from '@nestjs/common';
import { ClinicService } from './clinic.service';
import { ClinicController } from './clinic.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Clinic } from './entities/clinic.entity';

@Module({
  controllers: [ClinicController],
  providers: [ClinicService],
  imports: [TypeOrmModule.forFeature([Clinic])],
})
export class ClinicModule {}
