import { BaseEntity } from "base.entity";
import { Appointment } from "src/appointments/entities/appointment.entity";
import { User } from "src/users/entities/user.entity";
import { Column, Entity, JoinColumn, OneToMany, OneToOne } from "typeorm";

export enum BloodGroups {
  A_POSITIVE = 'A+',
  A_NEGATIVE = 'A-',
  B_POSITIVE = 'B+',
  B_NEGATIVE = 'B-',
  AB_POSITIVE = 'AB+',
  AB_NEGATIVE = 'AB-',
  O_POSITIVE = 'O+',
  O_NEGATIVE = 'O-'
}

@Entity('PatientProfile')
export class PatientProfile extends BaseEntity {

  @Column({  nullable: true })
  dateOfBirth: string;

  @Column({ nullable: true })
  age: string;

  @Column({ type: 'enum', enum: BloodGroups, nullable: true })
  bloodGroup: BloodGroups;

  @Column({ nullable: true })
  userId: number;

   @OneToOne(() => User, (user) => user.patientProfile)
   @JoinColumn({ name: 'userId' })
   user: User;

   @OneToMany(() => Appointment, (appointment) => appointment.patient)
   appointments: Appointment[];
}