import { ApiProperty } from '@nestjs/swagger';
import { Genders } from '../entities/user.entity';

export class CreateUserDto {

  @ApiProperty()
  fullName: string;

  @ApiProperty({ enum: Genders })
  gender: Genders;


  @ApiProperty()
  country: string;

  @ApiProperty()
  city: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  phoneNumber: string;

  @ApiProperty()
  password: string;

  @ApiProperty()
  confirmPassword: string;
  

}
