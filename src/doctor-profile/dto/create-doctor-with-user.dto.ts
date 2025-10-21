// create-doctor-with-user.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { CreateDoctorProfileDto } from './create-doctor-profile.dto';
import { CreateUserDto } from 'src/users/dto/create-user.dto';

export class CreateDoctorWithUserDto {
  @ApiProperty({
    type: CreateUserDto,
    example: {
      fullName: "shah",
      gender: "male", 
      country: "pakistan",
      city: "zig",
      email: "shah@gmail.com",
      phoneNumber: "23424324",
      password: "123456",
      confirmPassword: "123456"
    }
  })
  user: CreateUserDto;

  @ApiProperty({
    type: CreateDoctorProfileDto,
    example: {
      profilePic: "https://example.com/profile.jpg",
      yearsOfExperience: 5,
        FeesPerConsultation: "500",
        Description: "Experienced cardiologist with a passion for patient care.",
      primarySpecialization: ["cardiology", "Internal Medicine"],
      servicesTreatementOffered: ["ECG", "Angioplasty"],
      conditionTreatments: ["hypertension", "Diabetes"],


      education: [
        {
          degreeName: "MBBS",
          institute: "Harvard Medical School", 
          fieldOfStudy: "Medicine"
        }
      ]
    }
  })
  doctorProfile: CreateDoctorProfileDto;
}