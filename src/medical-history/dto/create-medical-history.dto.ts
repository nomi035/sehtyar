import { ApiProperty } from '@nestjs/swagger';

export class CreateMedicalHistoryDto {
  @ApiProperty({ example: '2025-01-31' })
  visitDate: string;

  @ApiProperty({ example: 'Hypertension' })
  diagnosis: string;

  @ApiProperty({ required: false, example: 'Headache, dizziness' })
  symptoms?: string;

  @ApiProperty({ required: false, example: 'Lifestyle changes' })
  treatment?: string;

  @ApiProperty({ required: false, example: 'Lisinopril 10mg daily' })
  medications?: string;

  @ApiProperty({ required: false, example: 'Follow-up in 2 weeks' })
  notes?: string;

  @ApiProperty({ required: false, example: 'Blood test' })
  tests?: string;

  @ApiProperty({ required: false, example: 'Cholesterol high' })
  testResults?: string;

  @ApiProperty({ required: false, example: '2025-02-14' })
  nextVisitDate?: string;



  @ApiProperty({ example: 1, description: 'Appointment ID', required: false })
  appointmentId?: number;

  @ApiProperty({ example: 1, description: 'user id of the patient' })
  userId?: number;
}



