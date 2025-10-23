import { ApiProperty } from "@nestjs/swagger";

export class CreateHospitalDto {
    @ApiProperty()
    name: string;

    @ApiProperty()
    address: string;

    @ApiProperty()
    phone: string;

    @ApiProperty({
        required: false
    })
    isClinic?: boolean;

    @ApiProperty({

    })
    doctorId?: number;
}
