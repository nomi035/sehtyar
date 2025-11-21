import { Module } from '@nestjs/common';
import { ClinicService } from './clinic.service';
import { ClinicController } from './clinic.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Clinic } from './entities/clinic.entity';
import { UsersModule } from 'src/users/users.module';
import { AppointmentsModule } from 'src/appointments/appointments.module';

@Module({
  controllers: [ClinicController],
  providers: [ClinicService],
  imports: [TypeOrmModule.forFeature([Clinic]),UsersModule,AppointmentsModule],
  exports:[ClinicService]
})
export class ClinicModule {}
