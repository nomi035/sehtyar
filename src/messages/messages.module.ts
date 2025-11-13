import { Module } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { MessagesController } from './messages.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Message } from './entities/message.entity';
import { UsersModule } from 'src/users/users.module';
import { MessagesGateway } from './messages.gateway';
import { FileUploadModule } from 'src/file-upload/file-upload.module';

@Module({
  controllers: [MessagesController],
  providers: [MessagesGateway, MessagesService],
  imports:[TypeOrmModule.forFeature([Message]),UsersModule,FileUploadModule],
})
export class MessagesModule {}
