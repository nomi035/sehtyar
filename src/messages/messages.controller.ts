import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseInterceptors, UploadedFile } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { UpdateMessageDto } from './dto/update-message.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { FileService } from 'src/file-upload/file-upload.service';

@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService,
    private readonly fileService: FileService
  ) { }

  @Post()
  create(@Body() createMessageDto: CreateMessageDto) {
    return this.messagesService.create(createMessageDto);
  }

  @Get()
  findAll() {
    return this.messagesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.messagesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateMessageDto: UpdateMessageDto) {
    return this.messagesService.update(+id, updateMessageDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.messagesService.remove(+id);
  }

  @Get('/communication/logs')
  findConvesationLogs(@Query('senderId') senderId: number, @Query('receiverId') receiverId: number) {
    return this.messagesService.findbysender(senderId, receiverId);
  }

  @UseInterceptors(FileInterceptor('file'))
  @Post('send/file')
  async sendFile(@Body() createMessageDto: CreateMessageDto, @UploadedFile() file: Express.Multer.File) {
    if (file != undefined) {
      const fileUpload = await this.fileService.uploadToS3(
        file.buffer,
        file.originalname,
      );
      return await this.messagesService.create({
        ...createMessageDto,
        messageBody: fileUpload.Location,
        isFile: true,
      });
    }
  }
}
