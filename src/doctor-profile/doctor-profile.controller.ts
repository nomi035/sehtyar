import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  NotFoundException,
} from '@nestjs/common';
import { DoctorProfileService } from './doctor-profile.service';
import { CreateDoctorProfileDto } from './dto/create-doctor-profile.dto';
import { UpdateDoctorProfileDto } from './dto/update-doctor-profile.dto';
import { UsersService } from 'src/users/users.service';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { CreateDoctorWithUserDto } from './dto/create-doctor-with-user.dto';
import { ApiBody } from '@nestjs/swagger';

@Controller('doctor-profile')
export class DoctorProfileController {
  constructor(
    private readonly userService: UsersService,
    private readonly doctorProfileService: DoctorProfileService,
  ) {}

  @Post()
// async create(
//   @Body() createUserDto: CreateUserDto,
//   @Body() createDoctorProfileDto: CreateDoctorProfileDto
// ) { 
  
//   const user = await this.userService.create(createUserDto);


//   return await this.doctorProfileService.create(createDoctorProfileDto, user);

  
// }
@ApiBody({ type: CreateDoctorWithUserDto })
async create(
  @Body() createDoctorWithUserDto: CreateDoctorWithUserDto,
) { 
  // console.log('User data:', createDoctorWithUserDto.user);
  console.log('Doctor profile data:', createDoctorWithUserDto.doctorProfile);
  
  const user = await this.userService.create(createDoctorWithUserDto.user);
  return await this.doctorProfileService.create(createDoctorWithUserDto.doctorProfile, user);
}

  @Get()
  findAll() {
    return this.doctorProfileService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.doctorProfileService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: number,
    @Body() updateDoctorProfileDto: UpdateDoctorProfileDto,
  ) {
    return this.doctorProfileService.update(+id, updateDoctorProfileDto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.doctorProfileService.remove(+id);
  }
}
