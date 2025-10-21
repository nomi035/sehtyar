import {ApiProperty} from "@nestjs/swagger";
export class CreateReviewDto {
    @ApiProperty()
    Title: string;
    
    @ApiProperty()
    Content: string;
}
