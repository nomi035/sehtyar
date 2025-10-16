import { Module } from '@nestjs/common';
import { ReceptionistProfileService } from './receptionist-profile.service';
import { ReceptionistProfileController } from './receptionist-profile.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReceptionistProfile } from './entities/receptionist-profile.entity';
import { UsersModule } from 'src/users/users.module';

@Module({
  imports: [TypeOrmModule.forFeature([ReceptionistProfile]),UsersModule],
  controllers: [ReceptionistProfileController],
  providers: [ReceptionistProfileService],
})
export class ReceptionistProfileModule {}
  