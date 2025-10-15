// create-receptionist-profile.dto.ts
import { ApiProperty } from '@nestjs/swagger';

export class CreateReceptionistProfileDto {
  @ApiProperty({ example: 'EMP-001', required: false })
  employeeId?: string;

  @ApiProperty({ example: 'Front Desk', required: false })
  department?: string;

  @ApiProperty({ example: 'morning', required: false })
  shift?: string;

  @ApiProperty()
  hireDate?: string;

  @ApiProperty({ example: 50000, required: false })
  salary?: string;

  @ApiProperty({  required: false })
  userId?: number;
}