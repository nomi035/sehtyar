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

  @ApiProperty({ required: false })
  instructions?: string;

  @ApiProperty()
   userId: number;

  @ApiProperty()
  appointmentId: number;
}
