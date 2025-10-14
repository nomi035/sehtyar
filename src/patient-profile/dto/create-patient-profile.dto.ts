import { ApiProperty } from "@nestjs/swagger";
import { BloodGroups } from "../entities/patient-profile.entity";
import { User } from "src/users/entities/user.entity";

export class CreatePatientProfileDto {

    @ApiProperty()
    dateOfBirth: string;

    @ApiProperty()
    age: string;

    @ApiProperty()
    bloodGroup: BloodGroups;

    @ApiProperty()
    userId: number;

}
