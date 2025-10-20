import { ApiProperty } from "@nestjs/swagger";

export class CreatePreviousHistoryDto {

    @ApiProperty()
    reportsFiles?: string[];

    @ApiProperty()
    surgeriesFiles?: string[];

    @ApiProperty()
    patientId?: number;
}
