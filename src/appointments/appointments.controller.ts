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
  UseInterceptors,
  UploadedFiles,
  Query,
  UploadedFile
} from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { UsersService } from 'src/users/users.service';
import { AuthService } from 'src/auth/auth.service';
import { UserRole } from 'src/users/enum/user.enum';
import { currentUser } from 'src/decorators/currentUser';
import { DoctorProfileService } from 'src/doctor-profile/doctor-profile.service';
import { JwtAuthGuard } from 'src/auth/guards/auth.guards';
import { ApiBearerAuth } from '@nestjs/swagger';
import { FileFieldsInterceptor, FileInterceptor } from '@nestjs/platform-express';
import { FileService } from 'src/file-upload/file-upload.service';
import { ApiQuery, ApiTags } from '@nestjs/swagger';
import { use } from 'passport';
import { AppointmentStatus } from './entities/appointment.entity';

@Controller('appointments')
export class AppointmentsController {
  constructor(
    private readonly appointmentsService: AppointmentsService,
    private readonly usersService: UsersService,
    private readonly authService: AuthService,
    private readonly doctorService: DoctorProfileService,
    private readonly fileService: FileService,
  ) {}
 @UseInterceptors(
  FileFieldsInterceptor([{ name: 'medicalHistoryFiles', maxCount: 10 }]),
)
@Post()
async create(
  @UploadedFiles() files: { medicalHistoryFiles?: Express.Multer.File[] },
  @Body() createAppointmentDto: CreateAppointmentDto,
) {
  // const medicalFilesUrls = files.medicalHistoryFiles
  //   ? await Promise.all(
  //       files.medicalHistoryFiles.map((file) =>
  //         this.fileService.upload(file.buffer, file.originalname),
  //       ),
  //     )
  //   : [];

  const appointmentData = {
    ...createAppointmentDto,
    

    
  };

  if (createAppointmentDto.userId) {
    return this.appointmentsService.create(appointmentData);
  } else {
    const userExists = await this.usersService.findOneByEmailOrNumber(
      createAppointmentDto.email,
      createAppointmentDto.phoneNumber,
    );

    if (userExists) {
      throw new HttpException('user already exists', 400);
    }

    const newUser = await this.usersService.create({
      email: createAppointmentDto.email,
      password: '123456',
      role: UserRole.PATIENT,
      fullName: createAppointmentDto.patientName||'',
      country: '',
      city: '',
      phoneNumber: createAppointmentDto.phoneNumber,
    });

    const token = await this.authService.assignToken(newUser);

    const appointments = await this.appointmentsService.create({
      ...appointmentData,
      userId: newUser.id,
    });

    return { token, appointment: appointments };
  }
}

@UseGuards(JwtAuthGuard)
@Post('/by/clinic')
async createForClinic(
  @UploadedFiles() files: { medicalHistoryFiles?: Express.Multer.File[] },
  @Body() createAppointmentDto: CreateAppointmentDto,
  @currentUser() user: any,
) {
    const activeUser=await this.usersService.findOne(user.userId)
  

  const appointmentData = {
    ...createAppointmentDto,
    clinicId: activeUser!.clinicId,
    isClinicAppointment:true
    
  };

  if (createAppointmentDto.userId) {
    return this.appointmentsService.create(appointmentData);
  } else {
    const userExists = await this.usersService.findOneByEmailOrNumber(
      createAppointmentDto.email,
      createAppointmentDto.phoneNumber,
    );
  
    if (userExists) {
      throw new HttpException('user already exists', 400);
    }

    const newUser = await this.usersService.create({
      email: createAppointmentDto.email,
      password: '123456',
      role: UserRole.PATIENT,
      fullName: createAppointmentDto.patientName||'',
      country: '',
      city: '',
      phoneNumber: createAppointmentDto.phoneNumber,
    });

    const token = await this.authService.assignToken(newUser);

    const appointments = await this.appointmentsService.create({
      ...appointmentData,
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

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
   @Get('/by/clinic')
 async findAllByClinic(@currentUser() user: any) {
     const activeUser=await this.usersService.findOne(user.userId)
     if(activeUser!.clinicId==null){
       throw new HttpException('User is not associated with any clinic',400)
     }
    return this.appointmentsService.findAllByClinic(activeUser!.clinicId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.appointmentsService.findOne(+id);
  }


 @Patch(':id')
@UseInterceptors(
  FileFieldsInterceptor([
    { name: 'medicalHistoryFiles', maxCount: 10 },
    { name: 'prescriptionFile', maxCount: 1 },
  ])
)
async update(
  @Param('id') id: string,
  @UploadedFiles()
  files: {
    medicalHistoryFiles?: Express.Multer.File[],
    prescriptionFile?: Express.Multer.File[],
  },
  @Body() updateAppointmentDto: UpdateAppointmentDto,
) {

  console.log('Files received:', files); // Debugging line
  const medicalFilesUrls = files?.medicalHistoryFiles
    ? await Promise.all(
        files.medicalHistoryFiles.map((file) =>
          
          (this.fileService.uploadToS3(file.buffer, file.originalname)).then(url => url.Location),
        ),
      )
    : [];

  if (files?.prescriptionFile && files.prescriptionFile[0]) {
    const file = files.prescriptionFile[0];
    const url = await this.fileService.uploadToS3(file.buffer, file.originalname);
    updateAppointmentDto.prescriptionFile = url.Location;
     updateAppointmentDto.status = AppointmentStatus.COMPLETED
  }

  const existing = await this.appointmentsService.findOne(+id);
  if (!existing) {
    throw new HttpException('Appointment not found', 404);
  }

  const updatedData = {
    ...updateAppointmentDto,
    medicalHistoryFiles: [
      ...((existing.medicalHistoryFiles as string[]) || []),
      ...medicalFilesUrls,
    ],
  };

  return this.appointmentsService.update(+id, updatedData);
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

    @Get('for/doctors')
  async getDoctorFutureAppointments(@Query('doctorId') doctorId: string) {
    return this.appointmentsService.getDoctorFutureAppointments(+doctorId);
  }

  @ApiBearerAuth()
  @Get('/patient/completed/status')
  @UseGuards(JwtAuthGuard)
  async getPatientCompletedAppointments(@currentUser() user: any) {
    return this.appointmentsService.getPatientCompletedAppointments(user.userId);
  }
  @ApiBearerAuth()
  @Get('/doctor/recent')
   @UseGuards(JwtAuthGuard)
  async getDoctorRecentAppointments(@currentUser()user:any) 
  {
    const doctor=await this.doctorService.findDoctorByUserId(user.userId)
    return await this.appointmentsService.getDoctorRecentAppointments(doctor.id);
  }

  //   @Patch(':id')
  // @UseInterceptors(FileInterceptor('prescriptionFile'))
  // async updateTicket(@Param('id') id: string, @UploadedFile() file: Express.Multer.File,  @Body() updateAppointmentDto: UpdateAppointmentDto) {

  //   if (file) {
  //    const url = await this.fileService.uploadToS3(file.buffer, file.originalname);
  //     updateAppointmentDto.prescriptionFile = url.Location;
  //     return await this.appointmentsService.update(+id, updateAppointmentDto);

  //   }
  //   else{
  //     throw new HttpException('File not found', 404);
  //   }



  // }
}
