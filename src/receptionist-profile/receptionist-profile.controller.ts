import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ReceptionistProfileService } from './receptionist-profile.service';
import { CreateReceptionistProfileDto } from './dto/create-receptionist-profile.dto';
import { UpdateReceptionistProfileDto } from './dto/update-receptionist-profile.dto';

@Controller('receptionist-profile')
export class ReceptionistProfileController {
  constructor(private readonly receptionistProfileService: ReceptionistProfileService) {}

  @Post()
  create(@Body() createReceptionistProfileDto: CreateReceptionistProfileDto) {
    return this.receptionistProfileService.create(createReceptionistProfileDto);
  }

  @Get()
  findAll() {
    return this.receptionistProfileService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.receptionistProfileService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateReceptionistProfileDto: UpdateReceptionistProfileDto) {
    return this.receptionistProfileService.update(+id, updateReceptionistProfileDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.receptionistProfileService.remove(+id);
  }
}
