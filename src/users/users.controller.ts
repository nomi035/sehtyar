import { Controller, Get, Post, Body, Patch, Param, Delete, HttpException, UseGuards, UseInterceptors, UploadedFiles ,Query} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { identity } from 'rxjs';
import { UserRole } from './enum/user.enum';
import { JwtAuthGuard } from 'src/auth/guards/auth.guards';
import { ApiBearerAuth } from '@nestjs/swagger';
import { currentUser } from 'src/decorators/currentUser';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { FileService } from 'src/file-upload/file-upload.service';
import { PatientProfileService } from 'src/patient-profile/patient-profile.service';



@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService,
      private readonly fileService: FileService,
      private readonly patientProfileService:PatientProfileService

  ) { }

  @Post()
  async create(@Body() createUserDto: CreateUserDto) {
    const userExist = await this.usersService.findOneByEmail(createUserDto.email);
    console.log("i am user", userExist)
    if (userExist) {
      throw new HttpException('User already exists', 400);
    }
    return this.usersService.create(createUserDto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
   @UseInterceptors(
      FileFieldsInterceptor([
        { name: 'previousReportsFiles', maxCount: 10 },
      ]),
    )
  @Post('/created/By')
  async createdByDoctor(@Body() createUserDto: CreateUserDto,@currentUser() user:any,
@UploadedFiles()
    files: {
      
      previousReportsFiles?: Express.Multer.File[];
    },) {
    const userExist = await this.usersService.findOneByEmail(createUserDto.email);
    console.log("i am user", userExist)
    if (userExist) {
      throw new HttpException('User already exists', 400);
    }
    const userCreated=await this.usersService.create({ ...createUserDto, role: UserRole.PATIENT,createdBy:user.userId });
    if(files.previousReportsFiles!==undefined){
      console.log("previous files",files.previousReportsFiles)
        const reportsUrls = files.previousReportsFiles
      ? await Promise.all(
          files.previousReportsFiles.map((file) =>
            this.fileService.upload(file.buffer, file.originalname),
          ),
        )
      : [];
      const patientProfile=await this.patientProfileService.create({
        userId:userCreated.id,
        previousReportsFiles:reportsUrls
      })

    }
    return userCreated;
  }

  @Get()
  findAll(@Query('role')role:UserRole) {
    return this.usersService.findAll(role);
  }

 @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Post('/by/clinic')
  async createByClinic(@Body() createUserDto: CreateUserDto,@currentUser() user:any) {
    const userExist = await this.usersService.findOneByEmail(createUserDto.email);
    console.log("i am user", userExist)
    if (userExist) {
      throw new HttpException('User already exists', 400);
    }
    const activeUser=await this.usersService.findOne(user.userId);
    if(activeUser){
     createUserDto.clinicId=activeUser.clinicId; 
    return this.usersService.create(createUserDto);
    }
  }
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  @Get('/by/clinic')
  async findAllByClinic(@Query('role')role:UserRole,@currentUser() user:any) {
    const activeUser=await this.usersService.findOne(user.userId);
    if(activeUser)
    return this.usersService.findByClinic(role,activeUser.clinicId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(+id, updateUserDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }

   @Delete('/soft/Delete/:id')
  softlyRemove(@Param('id') id: string) {
    return this.usersService.softDelete(+id);
  }
}
