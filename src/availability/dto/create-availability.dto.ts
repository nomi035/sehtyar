import { ApiProperty } from "@nestjs/swagger";
import { AvailabilityType, SlotType } from "../availability.enum";
export class CreateAvailabilityDto {

    @ApiProperty()
    dayOfWeek: string;

    @ApiProperty()
    startTime: string;

    @ApiProperty()
    endTime: string;

    @ApiProperty({default:AvailabilityType.CLINIC})
    availabilityType: AvailabilityType;

    @ApiProperty({default:SlotType.MORNING})
    slotType: SlotType;

    @ApiProperty({required:false})
    isActive?: boolean;
    @ApiProperty()
    doctorId: number;

    @ApiProperty({required:true})
    hospitalId?: number;
}
