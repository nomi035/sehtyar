import { ApiProperty } from "@nestjs/swagger";

export class CreatePatientProfileDto {
  @ApiProperty({ required: false })
  profilePic?: string;

  @ApiProperty({ required: false })
  dateOfBirth?: string;
  
  @ApiProperty({ required: false })
  age?: string;

  @ApiProperty({ required: false })
  bloodGroup?: string;

  @ApiProperty({ required: false })
  userId?: number;

  @ApiProperty({ required: false })
  height?: string;

  @ApiProperty({ required: false })
  weight?: string;

  @ApiProperty({ type: [String], required: false })
  allergies?: string[];

  @ApiProperty({ required: false })
  emergencyContact?: string;

  @ApiProperty({ required: false })
  previousReportsFiles?: string[];

  
}
