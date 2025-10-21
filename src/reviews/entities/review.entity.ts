
import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'base.entity';
import { PatientProfile } from "src/patient-profile/entities/patient-profile.entity";
import { DoctorProfile } from "src/doctor-profile/entities/doctor-profile.entity";
@Entity('reviews')
export class Review extends BaseEntity {
@Column({nullable:true})
title: string;

@Column({nullable:true})
content: string;

  @ManyToOne(() => PatientProfile, (patient) => patient.reviews, {
    onDelete: 'CASCADE',
  })
   @JoinColumn({ name: 'patientId' })
  patient: PatientProfile;

    @ManyToOne(() => DoctorProfile, (doctor) => doctor.reviews, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'doctorId' })
  doctor: DoctorProfile;
}
