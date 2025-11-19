import { ApiProperty } from "@nestjs/swagger";

export class CreateReviewDto {
  @ApiProperty()
  title: string;

  @ApiProperty()
  content: string;


  @ApiProperty()
  patientId: number;
  
  @ApiProperty()
  doctorId: number;

  @ApiProperty()
  ratings: number;
}
