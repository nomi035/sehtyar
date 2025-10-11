import { PartialType } from '@nestjs/swagger';
import { CreateReceptionistProfileDto } from './create-receptionist-profile.dto';

export class UpdateReceptionistProfileDto extends PartialType(CreateReceptionistProfileDto) {}
