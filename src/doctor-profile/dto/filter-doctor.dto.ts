import { ApiPropertyOptional } from '@nestjs/swagger';

export class FilterDoctorDto {
  @ApiPropertyOptional({ example: 'Cardiology' })
  specialization?: string;



  @ApiPropertyOptional({ description: 'Filter by city (from user table)' })
  city?: string;
}
