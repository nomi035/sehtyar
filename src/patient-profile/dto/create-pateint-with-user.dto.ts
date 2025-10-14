// create-doctor-with-user.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { CreatePatientProfileDto } from './create-patient-profile.dto';
import { CreateDoctorProfileDto } from 'src/doctor-profile/dto/create-doctor-profile.dto';

export class CreatePatientWithUserDto {
  @ApiProperty({
    type: CreateUserDto,
    example: {
      fullName: "shah",
      gender: "male", 
      country: "pakistan",
      city: "zig",
      email: "shah@gmail.com",
      phoneNumber: "23424324",
      password: "123456",
      confirmPassword: "123456"
    }
  })
  user: CreateUserDto;

  @ApiProperty({
    type: CreatePatientProfileDto,
    example: {
        dateOfBirth: "1990-01-01",
        age: "31",
        bloodGroup: "A+",
        userId: 1
    }
  })
  patientProfile: CreatePatientProfileDto;
}