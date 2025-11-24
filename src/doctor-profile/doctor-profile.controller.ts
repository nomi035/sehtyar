import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  NotFoundException,
  UseInterceptors,
  UploadedFile,
  Query,
  UseGuards,
  BadRequestException,
} from '@nestjs/common';
import { DoctorProfileService } from './doctor-profile.service';
import { CreateDoctorProfileDto } from './dto/create-doctor-profile.dto';
import { UpdateDoctorProfileDto } from './dto/update-doctor-profile.dto';
import { UsersService } from 'src/users/users.service';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { CreateDoctorWithUserDto } from './dto/create-doctor-with-user.dto';
import { FilterDoctorDto } from './dto/filter-doctor.dto';
import { ApiBearerAuth, ApiBody } from '@nestjs/swagger';
import { DataSource } from 'typeorm';
import { FileService } from 'src/file-upload/file-upload.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { UserRole } from 'src/users/enum/user.enum';
import { get } from 'http';
import { PatientProfileService } from 'src/patient-profile/patient-profile.service';
import { JwtAuthGuard } from 'src/auth/guards/auth.guards';
import { currentUser } from 'src/decorators/currentUser';
import { ClinicService } from 'src/clinic/clinic.service';

@Controller('doctor-profile')
export class DoctorProfileController {
  constructor(
    private readonly userService: UsersService,
    private readonly doctorProfileService: DoctorProfileService,
    private readonly fileService: FileService,
    private readonly dataSource: DataSource,
    private readonly clinicService: ClinicService,

  ) { }

  @Post()
  @UseInterceptors(FileInterceptor('profilePic'))
  @ApiBody({ type: CreateDoctorWithUserDto })
  async create(
    @UploadedFile() file: Express.Multer.File,
    @Body() body:any
  ) {
    const createDoctorWithUserDto: CreateDoctorWithUserDto = {
        user: JSON.parse(body.user),
        doctorProfile: JSON.parse(body.doctorProfile)
    };

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const userExist = await this.userService.findOneByEmail(createDoctorWithUserDto.user.email);
      if (userExist) {
        throw new NotFoundException('User already exists');
      }

      const user = await this.userService.create({ ...createDoctorWithUserDto.user, role: UserRole.DOCTOR });

      let profilePicUrl = '';
      if (file) {
        const uploadResult = await this.fileService.uploadToS3(file.buffer, file.originalname);
        profilePicUrl = uploadResult.Location;
      }

      const doctorProfile = await this.doctorProfileService.create({
        ...createDoctorWithUserDto.doctorProfile,
        userId: user.id,
        profilePic: profilePicUrl,
      });

      await queryRunner.commitTransaction();
      return doctorProfile;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  @UseGuards(JwtAuthGuard)
  @Post('/by/clinic')
  @UseInterceptors(FileInterceptor('profilePic'))
  @ApiBody({ type: CreateDoctorWithUserDto })
  async createByClinic(
    @UploadedFile() file: Express.Multer.File,
    @Body() body: any,
    @currentUser() user: any,
  ) 
  {
    const createDoctorWithUserDto: CreateDoctorWithUserDto = {
        user: JSON.parse(body.user),
        doctorProfile: JSON.parse(body.doctorProfile)
    };

    
    const activeUser = await this.userService.findOne(user.userId);
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
     
      const userExist = await this.userService.findOneByEmail(createDoctorWithUserDto.user.email);
      if (userExist) {
        throw new NotFoundException('User already exists');
      }

      if(activeUser){
      const newUser = await this.userService.create({ ...createDoctorWithUserDto.user, role: UserRole.CLINICDOCTOR ,clinicId: activeUser.clinicId});

      let profilePicUrl = '';
      if (file) {
        const uploadResult = await this.fileService.uploadToS3(file.buffer, file.originalname);
        profilePicUrl = uploadResult.Location;
      }

      const doctorProfile = await this.doctorProfileService.create({
        ...createDoctorWithUserDto.doctorProfile,
        userId: newUser.id,
        profilePic: profilePicUrl,

     
      });
    
    

      await queryRunner.commitTransaction();
      return doctorProfile;
    }
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  @UseGuards(JwtAuthGuard)
  @Post('/individual/doctor')
  @UseInterceptors(FileInterceptor('profilePic'))
  @ApiBody({ type: CreateDoctorWithUserDto })
  async createByIndividualDoctor(
    @UploadedFile() file: Express.Multer.File,
    @Body() body:any,
    @currentUser() user: any,
  ) {
        const createDoctorWithUserDto: CreateDoctorWithUserDto = {
        user: JSON.parse(body.user),
        doctorProfile: JSON.parse(body.doctorProfile)
    };
    const activeUser = await this.userService.findOne(user.userId);
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
       const clinic=await this.clinicService.create({
        isDoctorClinic:true,
      })
      const userExist = await this.userService.findOneByEmail(createDoctorWithUserDto.user.email);
      if (userExist) {
        throw new NotFoundException('User already exists');
      }

      if(activeUser){
      const newUser = await this.userService.create({ ...createDoctorWithUserDto.user, role: UserRole.INDIVIDUALDOCTOR ,clinicId:clinic.id});

      let profilePicUrl = '';
      if (file) {
        const uploadResult = await this.fileService.uploadToS3(file.buffer, file.originalname);
        profilePicUrl = uploadResult.Location;
      }

      const doctorProfile = await this.doctorProfileService.create({
        ...createDoctorWithUserDto.doctorProfile,
        userId: newUser.id,
        profilePic: profilePicUrl,

     
      });
    
    

      await queryRunner.commitTransaction();
      return doctorProfile;
    }
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  @Get()
  findAll() {
    return this.doctorProfileService.findAll();
  }

@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
  @Get('/by/clinic')
  async findByClinic(@currentUser() user: any) {
    const activeUser = await this.userService.findOne(user.userId);
    if(activeUser!.clinicId==null){
      throw new NotFoundException('User is not associated with any clinic')
    }
    return this.doctorProfileService.findAllByClinic(activeUser!.clinicId);
  }
    @Get('/individual/doctor')
  async findIndividualDoctor() {
    return this.doctorProfileService.findAllIndividualDoctors();
   
  }
  @Get('specialization')
  async filterBySpecialization(@Query() filters: FilterDoctorDto) {
    return this.doctorProfileService.filterBySplecialization(filters);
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
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('patients/only')
  async findDoctorPatients(@currentUser() user: any) {
    const doctor = await this.doctorProfileService.findDoctorByUserId(user.userId)
    return await this.userService.findPatientsByDoctorId(doctor.id,user.userId)
  }

  @Patch('/add/resceptionist')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  async addReceptionistToDoctor(
    @currentUser() user: any,
  @Body()createUserDto:CreateUserDto){
      const activeUser = await this.userService.findOne(user.userId);
      if(activeUser?.role!==UserRole.INDIVIDUALDOCTOR){
        throw new BadRequestException('Only individual doctors clinic can add receptionists');
      }
      
      const doctor = await this.doctorProfileService.findDoctorWithReceptionist(user.userId)
      console.log(doctor!.receptionist);
      
      if(doctor!.receptionist===null){
        const receptionistUser=await this.userService.create({...createUserDto,role:UserRole.RECEPTIONIST,clinicId:activeUser.clinicId})
        doctor!.receptionist=receptionistUser
        await this.doctorProfileService.update(doctor!.id,doctor!)
         return "receptionist added successfully"

      }
      else 
      throw new BadRequestException('Doctor already have a receptionist');
     

    }
    @ApiBearerAuth()
    @Get('/individual/doctor/receptionist')
    @UseGuards(JwtAuthGuard)
    async getIndividualDoctorReceptionist(@currentUser() user:any){
    
     const doctor = await this.doctorProfileService.findDoctorWithReceptionist(user.userId)
     return doctor
    }


}
