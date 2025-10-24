import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpException,
  UseGuards,
} from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { UsersService } from 'src/users/users.service';
import { AuthService } from 'src/auth/auth.service';
import { UserRole } from 'src/users/enum/user.enum';
import { Genders } from 'src/users/entities/user.entity';
import { currentUser } from 'src/decorators/currentUser';
import { DoctorProfileService } from 'src/doctor-profile/doctor-profile.service';
import { JwtAuthGuard } from 'src/auth/guards/auth.guards';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('appointments')
export class AppointmentsController {
  constructor(
    private readonly appointmentsService: AppointmentsService,
    private readonly usersService: UsersService,
    private readonly authService: AuthService,
    private readonly doctorService: DoctorProfileService,
  ) {}

  @Post()
  async create(@Body() createAppointmentDto: CreateAppointmentDto) {
    if (createAppointmentDto.userId) {
      return this.appointmentsService.create(createAppointmentDto);
    } else {
      const userExsists = await this.usersService.findOneByEmailOrNumber(
        createAppointmentDto.email,createAppointmentDto.phoneNumber
      );
      if (userExsists) {
        throw new HttpException('user already exsists', 400);
      }

      const newUser = await this.usersService.create({
        email: createAppointmentDto.email,
        password: '123456',
        role: UserRole.PATIENT,
        fullName: 'Patient User',
        gender: Genders.MALE,
        country: '',
        city: '',
        phoneNumber: createAppointmentDto.phoneNumber,
      });

      const token = await this.authService.assignToken(newUser);
      const appointments = await this.appointmentsService.create({
        ...createAppointmentDto,
        userId: newUser.id,
      });
      return { token, appointment: appointments };
    }
  }

  @Get('patient/:userId')
  findOneByUserId(@Param('userId') userId: string) {
    return this.appointmentsService.findOneByUserId(+userId);
  }

  @Get()
  findAll() {
    return this.appointmentsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.appointmentsService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateAppointmentDto: UpdateAppointmentDto,
  ) {
    return this.appointmentsService.update(+id, updateAppointmentDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.appointmentsService.remove(+id);
  }
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('for/doctor')
  async getDoctorAppointments(@currentUser() user: any) {
    const docter = await this.doctorService.findDoctorByUserId(user.userId);
    return this.appointmentsService.getDoctorAppointments(docter.id);
  }
}
