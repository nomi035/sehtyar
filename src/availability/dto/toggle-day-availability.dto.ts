import { ApiProperty } from '@nestjs/swagger';

export class ToggleDayAvailabilityDto {
  @ApiProperty({ example: 'Monday' })

  dayOfWeek: string;

  @ApiProperty({ example: true })
  isActive: boolean;
}
