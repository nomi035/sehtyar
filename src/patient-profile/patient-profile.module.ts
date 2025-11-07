import { forwardRef, Module } from '@nestjs/common';
import { PatientProfileService } from './patient-profile.service';
import { PatientProfileController } from './patient-profile.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PatientProfile } from './entities/patient-profile.entity';
import { UsersModule } from 'src/users/users.module';
import { FileUploadModule } from 'src/file-upload/file-upload.module';

@Module({
  imports: [TypeOrmModule.forFeature([PatientProfile]),forwardRef
    (() => UsersModule)    ,FileUploadModule],
  controllers: [PatientProfileController],
  providers: [PatientProfileService],
  exports: [PatientProfileService]
})
export class PatientProfileModule {}
