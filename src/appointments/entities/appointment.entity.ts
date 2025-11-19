import { BaseEntity } from 'base.entity';
import { DoctorProfile } from 'src/doctor-profile/entities/doctor-profile.entity';

import { User } from 'src/users/entities/user.entity';

import { Column, Entity, ManyToOne, JoinColumn, OneToMany } from 'typeorm';

export enum AppointmentStatus {
  PENDING = 'pending',
  NOTAPPEARED = 'notappeared',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export enum PaymentMethod {
  ONLINE = 'online',
  CASH = 'cash',
}

export enum AppointmentFor {
  MYSELF = 'myself',
  SOMEONE_ELSE = 'someone_else',
}

@Entity('appointments')
export class Appointment extends BaseEntity {
  // this is for the patient name if appointment is for someone else
  @Column({ nullable: true })
  patientName: string;

  @Column({ nullable: true })
  phoneNumber: string;
   @Column({ nullable: true })
  email: string;

  @Column({ type: 'enum', enum: PaymentMethod })
  paymentMethod: PaymentMethod;

  @Column({ nullable: true })
  amount: number;

  @Column({
    type: 'enum',
    enum: AppointmentStatus,
    default: AppointmentStatus.PENDING,
  })
  status: AppointmentStatus;

  @Column({ nullable: true })
  notes: string;

  @Column({ nullable: true })
  appointmentDate: Date

  @Column({ nullable: true })
  appointmentTime: string;

  @Column({ type: 'enum', enum: AppointmentFor, nullable: true })
  appointmentFor: AppointmentFor;

  @Column({ nullable: true })
  userId: number;

  @Column({ nullable: true })
  doctorId: number;
  
  @Column('simple-array', { nullable: true })
  medicalHistoryFiles: string[];

  @ManyToOne(() => DoctorProfile, (doctor) => doctor.appointments, {
    nullable: true,
  })
  @JoinColumn()
  doctor: DoctorProfile;

  @ManyToOne(() => User, (user) => user.appointments, {
    nullable: true,onDelete: 'CASCADE',
  })
  @JoinColumn()
  user: User;

  // @ManyToOne(() => PatientProfile, (pateint) => pateint.appointments, {
  //   nullable: true,
  // })
  // @JoinColumn()
  // bookedBy: PatientProfile;



 @Column({ nullable: true })
  prescriptionFile: string

  @Column({nullable:true})
  clinicId: number;

  @Column({ default: false })
  isClinicAppointment:boolean

  @Column({nullable:true,default:"inclinic"})
  appointmentType:string


}
