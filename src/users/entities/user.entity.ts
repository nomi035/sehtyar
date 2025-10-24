import { BaseEntity } from 'base.entity';
import { Appointment } from 'src/appointments/entities/appointment.entity';
import { DoctorProfile } from 'src/doctor-profile/entities/doctor-profile.entity';
import { PatientProfile } from 'src/patient-profile/entities/patient-profile.entity';
import { ReceptionistProfile } from 'src/receptionist-profile/entities/receptionist-profile.entity';
import { Prescription } from 'src/prescription/entities/prescription.entity';
import {PreviousMedicalHistory} from "src/previous-history/entities/previous-history.entity";
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne } from 'typeorm';
import { UserRole } from '../enum/user.enum';


export enum Genders {
  MALE = 'male',
  FEMALE = 'female',
}

@Entity('User')
export class User extends BaseEntity {
  @Column({ nullable: true })
  fullName: string;

  @Column({ type: 'enum', enum: Genders, nullable: true })
  gender: Genders;

  @Column({ nullable: true })
  country: string;

  @Column({ nullable: true })
  city: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  phoneNumber: string;

  @Column({ nullable: true })
  password: string;

  @Column({nullable:true})
  role:UserRole


  @OneToOne(() => DoctorProfile, (doctorProfile) => doctorProfile.user, {
    cascade: true,
  })
  doctorProfile: DoctorProfile;

  @OneToOne(() => PatientProfile, (patientProfile) => patientProfile.user, {
    cascade: true,
  })
  patientProfile: PatientProfile;

  
  @OneToOne(
    () => ReceptionistProfile,
    (receptionistProfile) => receptionistProfile.user,
    {
      cascade: true,
    },
  )
  receptionistProfile: ReceptionistProfile;

  @OneToMany(() => Appointment, (appointment) => appointment.user,{
      cascade: true,
    })
  appointments: Appointment[];

  @ManyToOne(() => User, {
     nullable: true,onDelete: 'CASCADE',
   })
   @JoinColumn()
   createdBy: User;

       @OneToMany(() => Prescription, (prescription) => prescription.user)
  prescriptions: Prescription[];
    @OneToOne(() => PreviousMedicalHistory, (medicalHistory) => medicalHistory.user)
    previousHistories: [];
  

}

