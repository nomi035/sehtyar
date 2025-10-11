import { Module } from '@nestjs/common';
import { ReceptionistProfileService } from './receptionist-profile.service';
import { ReceptionistProfileController } from './receptionist-profile.controller';

@Module({
  controllers: [ReceptionistProfileController],
  providers: [ReceptionistProfileService],
})
export class ReceptionistProfileModule {}
