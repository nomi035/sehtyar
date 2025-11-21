import { ApiProperty } from "@nestjs/swagger";

export class CreateClinicDto {
       @ApiProperty()
        name?: string;
    
         @ApiProperty()
        address?: string;
    
        @ApiProperty()
        phone?: string;
    
        
    
        @ApiProperty()
        isDoctorClinic: boolean;
    
        @ApiProperty()
        email?: string;
    
        @ApiProperty()
        password?: string;
}
