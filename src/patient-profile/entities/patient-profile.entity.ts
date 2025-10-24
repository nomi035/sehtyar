import { BaseEntity } from 'base.entity';
import { Appointment } from 'src/appointments/entities/appointment.entity';
import { MedicalHistory } from 'src/medical-history/entities/medical-history.entity';
import { User } from 'src/users/entities/user.entity';
import {Review} from "src/reviews/entities/review.entity";
import { Column, Entity, JoinColumn, OneToMany, OneToOne } from 'typeorm';
import { Prescription } from 'src/prescription/entities/prescription.entity';

// export enum BloodGroups {
//   A_POSITIVE = 'A+',
//   A_NEGATIVE = 'A-',
//   B_POSITIVE = 'B+',
//   B_NEGATIVE = 'B-',
//   AB_POSITIVE = 'AB+',
//   AB_NEGATIVE = 'AB-',
//   O_POSITIVE = 'O+',
//   O_NEGATIVE = 'O-'
// }

@Entity('PatientProfile')
export class PatientProfile extends BaseEntity {
  @Column({ nullable: true })
  profilePic: string;

  @Column({ nullable: true })
  dateOfBirth: string;

  @Column({ nullable: true })
  age: string;

  @Column({ nullable: true })
  bloodGroup: string;

  @Column({ nullable: true })
  userId: number;

  @Column({ nullable: true })
  height: string;

  @Column({ nullable: true })
  weight: string;

  @Column('text', { array: true, nullable: true })
  allergies: string[];

  @Column({ nullable: true })
  emergencyContact: string;

  @OneToOne(() => User, (user) => user.patientProfile)
  @JoinColumn({ name: 'userId' })
  user: User;

  @OneToMany(() => MedicalHistory, (medicalHistory) => medicalHistory.patient)
  medicalHistories: MedicalHistory[];

  @OneToOne(() => MedicalHistory, (medicalHistory) => medicalHistory.patient)
  previousHistories: MedicalHistory[];

   @OneToMany(() => Review, (review) => review.patient)
  reviews: Review[];

 
}

