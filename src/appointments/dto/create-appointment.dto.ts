// create-appointment.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import {
  AppointmentStatus,
  PaymentMethod,
  AppointmentFor,
} from '../entities/appointment.entity';

export class CreateAppointmentDto {
  @ApiProperty()
  patientName?: string;

  @ApiProperty()
  phoneNumber: string;

  @ApiProperty()
  email:string;

  @ApiProperty({default:PaymentMethod.CASH})
  paymentMethod: PaymentMethod;

  @ApiProperty()
  amount: number;

  @ApiProperty()
  notes?: string;

  @ApiProperty()
  appointmentDate?: Date;

  @ApiProperty()
  appointmentTime?: string;

  @ApiProperty({default:AppointmentFor.MYSELF})
  appointmentFor: AppointmentFor;

  @ApiProperty()
  doctorId: number;

  @ApiProperty()
  userId: number;

  @ApiProperty()
  prescriptionFile?: string;

  
  clinicId?: number;
  
   
  isClinicAppointment?:boolean

  @ApiProperty()
  appointmentType:string

  @ApiProperty()
  status: AppointmentStatus;

  // @ApiProperty()
  // bookedById: number;
}
