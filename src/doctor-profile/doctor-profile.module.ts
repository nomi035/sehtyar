import { Module } from '@nestjs/common';
import { DoctorProfileService } from './doctor-profile.service';
import { DoctorProfileController } from './doctor-profile.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DoctorProfile } from './entities/doctor-profile.entity';
import { User } from 'src/users/entities/user.entity';
import { UsersModule } from 'src/users/users.module';
import { FileUploadModule } from 'src/file-upload/file-upload.module';
import { PatientProfileModule } from 'src/patient-profile/patient-profile.module';
import { ClinicModule } from 'src/clinic/clinic.module';

@Module({
  imports: [TypeOrmModule.forFeature([DoctorProfile, User]), UsersModule, FileUploadModule,ClinicModule],
  controllers: [DoctorProfileController],
  providers: [DoctorProfileService],
  exports: [DoctorProfileService]
})
export class DoctorProfileModule { }
