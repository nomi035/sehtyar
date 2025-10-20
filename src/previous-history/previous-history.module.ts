import { Module } from '@nestjs/common';
import { PreviousHistoryService } from './previous-history.service';
import { PreviousHistoryController } from './previous-history.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PreviousMedicalHistory } from './entities/previous-history.entity';
import { FileService } from 'src/file-upload/file-upload.service';
import { FileUploadModule } from 'src/file-upload/file-upload.module';

@Module({
  imports: [TypeOrmModule.forFeature([PreviousMedicalHistory]),FileUploadModule],
  controllers: [PreviousHistoryController],
  providers: [PreviousHistoryService],
})
export class PreviousHistoryModule {}
