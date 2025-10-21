import { ApiProperty } from '@nestjs/swagger';

class DoctorEducationDto {
  @ApiProperty()
  degreeName: string;

  @ApiProperty()
  institute: string;

  @ApiProperty()
  fieldOfStudy: string;

  @ApiProperty()
  pmdcNo: string;

  @ApiProperty()
  startDate: string;

  @ApiProperty()
  endDate: string;

  @ApiProperty()
  isverified: boolean;
}

export class CreateDoctorProfileDto {
  @ApiProperty({ example: 'https://example.com/profile.jpg', required: false })
  profilePic?: string;


  @ApiProperty({ example: '10', required: false })
  yearsOfExperience?: string;

  @ApiProperty({ example: '500', required: false })
  FeesPerConsultation?: string;

  @ApiProperty({ example: 'Experienced cardiologist with a passion for patient care.', required: false })
  Description?: string;
  @ApiProperty({ type: [String], example: ['Cardiology', 'Internal Medicine'], required: false })
  primarySpecialization?: string[];

  @ApiProperty({ type: [String], example: ['ECG', 'Angioplasty'], required: false })
  servicesTreatmentOffered?: string[];

  @ApiProperty({ type: [String], example: ['Hypertension', 'Diabetes'], required: false })
  conditionTreatments?: string[];

  @ApiProperty({ type: [DoctorEducationDto], required: false, example: [
    {
      degreeName: 'MBBS',
      institute: 'Harvard Medical School',
      fieldOfStudy: 'Medicine',
      pmdcNo: '123456',
      startDate: '2010-01-01',
      endDate: '2015-01-01',
      isverified: true
    }
  ] })
  education?: DoctorEducationDto[];

  userId?: number;

}
