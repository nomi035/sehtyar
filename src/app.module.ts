import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { DoctorProfileModule } from './doctor-profile/doctor-profile.module';
import { ReceptionistProfileModule } from './receptionist-profile/receptionist-profile.module';
import { PatientProfileModule } from './patient-profile/patient-profile.module';
import { AppointmentsModule } from './appointments/appointments.module';
import { AvailabilityModule } from './availability/availability.module';
import { MedicalHistoryModule } from './medical-history/medical-history.module';
import { PreviousHistoryModule } from './previous-history/previous-history.module';
import { ReviewsModule } from './reviews/reviews.module';
import { HospitalModule } from './hospital/hospital.module';
import { PrescriptionModule } from './prescription/prescription.module';


@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
     TypeOrmModule.forRoot({
    type: 'postgres',
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_NAME,
    username: process.env.DB_USER ,
    password: process.env.DB_PASSWORD,
    url:process.env.database_url,
    autoLoadEntities: true,
    synchronize: true,
    //  ssl: {
    //  rejectUnauthorized: false,
    //  },
  }),
     UsersModule,
     AuthModule,
     DoctorProfileModule,
     ReceptionistProfileModule,
     PatientProfileModule,
     AppointmentsModule,
     AvailabilityModule,
     AuthModule,
     MedicalHistoryModule,
     PreviousHistoryModule,
     ReviewsModule,
     HospitalModule,
     PrescriptionModule,
    
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
