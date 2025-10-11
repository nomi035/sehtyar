import { ApiProperty } from '@nestjs/swagger';
import { UserRole } from '../enum/user.enum';

export class CreateUserDto {

  @ApiProperty()
  name: string;
  
  @ApiProperty()
  password: string;
  @ApiProperty()
  email: string;
  @ApiProperty()
  phone: string;


  @ApiProperty()
  address: string;

  @ApiProperty()
  role: UserRole;

 
}
