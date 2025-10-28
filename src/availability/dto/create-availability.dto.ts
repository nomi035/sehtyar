import { ApiProperty } from "@nestjs/swagger";
import { AvailabilityType } from "../availability.enum";
export class CreateAvailabilityDto {

    @ApiProperty()
    dayOfWeek: string;

    @ApiProperty()
    startTime: string;

    @ApiProperty()
    endTime: string;

    @ApiProperty({default:AvailabilityType.CLINIC})
    availabilityType: AvailabilityType;


    @ApiProperty({required:false})
    isActive?: boolean;
    @ApiProperty()
    doctorId: number;

    @ApiProperty({required:true})
    hospitalId?: number;
}
