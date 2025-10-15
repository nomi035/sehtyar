import { ApiProperty } from '@nestjs/swagger';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { CreateReceptionistProfileDto } from './create-receptionist-profile.dto';

export class CreateReceptionistWithUserDto {
  @ApiProperty({
    type: CreateUserDto,
    example: {
      fullName: "test",
      gender: "male", 
      country: "pakistan",
      city: "karachi",
      email: "test@gmail.com",
      phoneNumber: "0311-2399424",
      password: "123456",
      confirmPassword: "123456"
    }
  })
  user: CreateUserDto;

  @ApiProperty({
    type: CreateReceptionistProfileDto,
    example: {
      employeeId: "EMP-001",
      department: "Front Desk",
      shift: "morning",
      hireDate: "2023-10-10",
      userId: 1,
      salary: "50000"
    }
  })
  receptionistProfile: CreateReceptionistProfileDto;
}