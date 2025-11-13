import { ApiProperty } from "@nestjs/swagger";
import { BaseEntity } from "base.entity";
import { Appointment } from "src/appointments/entities/appointment.entity";
import { Availability } from "src/availability/entities/availability.entity";
import { User } from "src/users/entities/user.entity";
import { Hospital } from "src/hospital/entities/hospital.entity";
import { Review } from "src/reviews/entities/review.entity";
import { Column, Entity, JoinColumn, OneToMany, OneToOne } from "typeorm";

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
}

class DoctorEducation {

  @ApiProperty()
  degreeName: string;

  @ApiProperty()
  institute: string;

  @ApiProperty()
  fieldOfStudy: string;

  @ApiProperty()
  pmdcNo: string;

  @ApiProperty()
  startDate: string;

  @ApiProperty()
  endDate: string;

  @ApiProperty()
  isverified: boolean;

}

@Entity('DoctorProfile')
export class DoctorProfile extends BaseEntity {

  @Column({ nullable: true })
  profilePic: string;

  @Column({ nullable: true })
  yearsOfExperience: string;

  @Column({ nullable: true })
  FeesPerConsultation: string;

  @Column({ nullable: true })
  Description: string;

  @Column('text', { array: true, nullable: true })
  primarySpecialization: string[]


  @Column('text', { array: true, nullable: true })
  servicesTreatementOffered: string[]

  @Column('text', { array: true, nullable: true })
  conditionTreatments: string[];

  @Column({ type: 'jsonb', nullable: true })
  education: DoctorEducation[];

  @Column({ nullable: false })
  userId: number;

  @OneToOne(() => User, user => user.doctorProfile)
  @JoinColumn({ name: 'userId' })
  user: User;

  @OneToMany(() => Appointment, (appointment) => appointment.doctor)
  appointments: Appointment[];

  @OneToMany(() => Availability, (availability) => availability.doctor)
  availabilities: Availability[];

  @OneToMany(() => Review, (review) => review.doctor)
  reviews: Review[];

  @OneToMany(() => Hospital, (hospital) => hospital.doctor)
  hospitals: Hospital[];

  @OneToOne(() => User, { onDelete: 'CASCADE' })
  receptionist: User;


}

