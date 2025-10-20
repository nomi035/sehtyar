import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  UploadedFiles,
  NotFoundException,
} from '@nestjs/common';
import { PreviousHistoryService } from './previous-history.service';
import { CreatePreviousHistoryDto } from './dto/create-previous-history.dto';
import { UpdatePreviousHistoryDto } from './dto/update-previous-history.dto';
import {
  FileFieldsInterceptor,
  FilesInterceptor,
} from '@nestjs/platform-express';
import { FileService } from 'src/file-upload/file-upload.service';

@Controller('previous-history')
export class PreviousHistoryController {
  constructor(
    private readonly previousHistoryService: PreviousHistoryService,
    private readonly fileService: FileService,
  ) {}

  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'surgeriesFiles', maxCount: 10 },
      { name: 'reportsFiles', maxCount: 10 },
    ]),
  )
  @Post()
  async create(
    @UploadedFiles()
    files: {
      surgeriesFiles?: Express.Multer.File[];
      reportsFiles?: Express.Multer.File[];
    },
    @Body() createPreviousHistoryDto: CreatePreviousHistoryDto,
  ) {
    const surgeriesUrls = files.surgeriesFiles
      ? await Promise.all(
          files.surgeriesFiles.map((file) =>
            this.fileService.upload(file.buffer, file.originalname),
          ),
        )
      : [];

    const reportsUrls = files.reportsFiles
      ? await Promise.all(
          files.reportsFiles.map((file) =>
            this.fileService.upload(file.buffer, file.originalname),
          ),
        )
      : [];

    const updateDto = {
      ...createPreviousHistoryDto,
      surgeriesFiles: surgeriesUrls,
      reportsFiles: reportsUrls,
    };

    return this.previousHistoryService.create(updateDto);
  }

  @Get()
  findAll() {
    return this.previousHistoryService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.previousHistoryService.findOne(+id);
  }

@Patch(':id')
@UseInterceptors(
  FileFieldsInterceptor([
    { name: 'surgeriesFiles', maxCount: 10 },
    { name: 'reportsFiles', maxCount: 10 },
  ]),
)
async update(
  @Param('id') id: string,
  @UploadedFiles()
  files: {
    surgeriesFiles?: Express.Multer.File[];
    reportsFiles?: Express.Multer.File[];
  },
  @Body() updatePreviousHistoryDto: UpdatePreviousHistoryDto,
) {
  const surgeriesUrls = files.surgeriesFiles
    ? await Promise.all(
        files.surgeriesFiles.map((file) =>
          this.fileService.upload(file.buffer, file.originalname),
        ),
      )
    : [];

  const reportsUrls = files.reportsFiles
    ? await Promise.all(
        files.reportsFiles.map((file) =>
          this.fileService.upload(file.buffer, file.originalname),
        ),
      )
    : [];

  const updateDto = {
    ...updatePreviousHistoryDto,
    surgeriesFiles: surgeriesUrls.length
      ? surgeriesUrls
      : updatePreviousHistoryDto.surgeriesFiles,
    reportsFiles: reportsUrls.length
      ? reportsUrls
      : updatePreviousHistoryDto.reportsFiles,
  };

  return this.previousHistoryService.update(+id, updateDto);
}

@Delete(':id')
async remove(@Param('id') id: string) {
  const history = await this.previousHistoryService.findOne(+id);

  if (!history) {
    throw new NotFoundException('Previous medical history not found');
  }

  console.log('Found history:', history.id);

  if (history.reportsFiles?.length > 0) {
    for (const fileUrl of history.reportsFiles) {
      const key = this.extractKeyFromUrl(fileUrl);
      console.log('🧾 Trying to delete report file from S3:', key);
      await this.fileService.remove(key);
    }
  }

  if (history.surgeriesFiles?.length > 0) {
    for (const fileUrl of history.surgeriesFiles) {
      const key = this.extractKeyFromUrl(fileUrl);
      console.log('🔪 Trying to delete surgery file from S3:', key);
      await this.fileService.remove(key);
    }
  }

  await this.previousHistoryService.remove(+id);

  return { message: 'Previous history and files deleted successfully' };
}

private extractKeyFromUrl(url: string): string {
  try {
    const key = url.split('.com/')[1]; 
    console.log(' Extracted key:', key);
    return key;
  } catch (err) {
    console.error(' Could not extract key from URL:', url);
    return '';
  }
}
}
