import { ApiProperty } from '@nestjs/swagger';

export class CreatePrescriptionDto {
  @ApiProperty()
  diagnosis: string;

  @ApiProperty({
    type: 'array',
    items: {
      type: 'object',
      properties: {
        name: { type: 'string' },
        dosage: { type: 'string' },
        frequency: { type: 'string' },
        duration: { type: 'string' },
        notes: { type: 'string', nullable: true },
      },
    },
  })
  medications: {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
    notes?: string;
  }[];

    @ApiProperty({
    required: false,
    type: [String],
    example: ['Blood Test', 'X-Ray', 'ECG'],
  })
  tests?: string[];

    @ApiProperty({
    required: false,
    example: { high: 120, low: 80 },
    description: 'Blood pressure values (default: 120/80)',
  })
  bloodPressure?: {
    high: number;
    low: number;
  };
  @ApiProperty({ required: false })
  instructions?: string;

  @ApiProperty()
   userId: number;

  @ApiProperty()
  appointmentId: number;
}
