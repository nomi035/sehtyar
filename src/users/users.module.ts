import { forwardRef, Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { FileUploadModule } from 'src/file-upload/file-upload.module';
import { PatientProfileModule } from 'src/patient-profile/patient-profile.module';

@Module({
  imports:[TypeOrmModule.forFeature([User]),FileUploadModule,forwardRef(() => PatientProfileModule)],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService]
})
export class UsersModule {}
