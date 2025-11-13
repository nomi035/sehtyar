import { ApiProperty } from '@nestjs/swagger';
import { Genders, User } from '../entities/user.entity';
import { UserRole } from '../enum/user.enum';

export class CreateUserDto {

  @ApiProperty()
  fullName?: string;

  @ApiProperty({ enum: Genders })
  gender?: Genders;



  @ApiProperty()
  country?: string;

  @ApiProperty()
  city?: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  phoneNumber?: string;

  @ApiProperty()
  password: string;

  @ApiProperty()
  role: UserRole

   socketId?: string;

  createdBy?:User

  isDeleted?: boolean;

  clinicId?:number;
  

}
