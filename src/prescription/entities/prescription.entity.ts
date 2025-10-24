import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'base.entity';
import { PatientProfile } from 'src/patient-profile/entities/patient-profile.entity';
import {User} from "src/users/entities/user.entity";
import { Appointment } from 'src/appointments/entities/appointment.entity';

@Entity('prescriptions')
export class Prescription extends BaseEntity {
  @Column({ nullable: true })
  diagnosis: string;

  @Column({ type: 'jsonb', nullable: true })
  medications: {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
    notes?: string;
  }[];
 @Column({ type: 'text',array:true, nullable: true })
  tests?: string[];
  @Column({ nullable: true })
  instructions: string;

    @Column({
    type: 'jsonb',
    nullable: true,
    default: () => `'{"systolic": 120, "diastolic": 80}'`,
  })
  bloodPressure: {
    high: number;
    low: number;
  };
  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @ManyToOne(() => Appointment, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'appointmentId' })
  appointment: Appointment;
}
