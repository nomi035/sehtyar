import { PartialType } from '@nestjs/swagger';
import { CreatePreviousHistoryDto } from './create-previous-history.dto';

export class UpdatePreviousHistoryDto extends PartialType(CreatePreviousHistoryDto) {}
