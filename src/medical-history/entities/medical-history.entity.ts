import { BaseEntity } from 'base.entity';
import { Appointment } from 'src/appointments/entities/appointment.entity';
import { PatientProfile } from 'src/patient-profile/entities/patient-profile.entity';
import { User } from 'src/users/entities/user.entity';
import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';

@Entity('medical_histories')
export class MedicalHistory extends BaseEntity {
  @Column({ type: 'date' })
  visitDate: Date;

  @Column()
  diagnosis: string;

  @Column({ nullable: true })
  symptoms: string;

  @Column({ nullable: true })
  treatment: string;

  @Column({ nullable: true })
  medications: string;

  @Column({ nullable: true })
  notes: string;

  @Column({ nullable: true })
  tests: string;

  @Column({ nullable: true })
  testResults: string;

  @Column({ nullable: true })
  nextVisitDate: Date;

 
  @Column({ nullable: true })
  appointmentId: number;

  @Column({ nullable: true })
  userId: number;

  @ManyToOne(() => Appointment, (appointment) => appointment.medicalHistories, {
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  appointment: Appointment;

  @ManyToOne(() => User, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({name:"userId"})
  user: User;
}
