import { ApiProperty } from "@nestjs/swagger";

export class CreateAvailabilityDto {

    @ApiProperty()
    dayOfWeek: string;

    @ApiProperty()
    startTime: string;

    @ApiProperty()
    endTime: string;

    @ApiProperty()
    doctorId: number;
}
