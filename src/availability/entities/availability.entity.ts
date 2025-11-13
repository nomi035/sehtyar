import { BaseEntity } from "base.entity";
import { on } from "events";
import { DoctorProfile } from "src/doctor-profile/entities/doctor-profile.entity";
import { Column, Entity, ManyToOne, JoinColumn } from "typeorm";
import { AvailabilityType } from "../availability.enum";

@Entity('availabilities')
export class Availability extends BaseEntity {

  @Column({ nullable: true })
  dayOfWeek: string;

  @Column({ type: 'time', nullable: true })
  startTime: string;

  @Column({ type: 'time', nullable: true })
  endTime: string;

  @Column({
    type: 'enum',
    enum: AvailabilityType,
    default: AvailabilityType.CLINIC,
  })
  availabilityType: AvailabilityType;




  @ManyToOne(() => DoctorProfile, (doctor) => doctor.availabilities, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'doctorId' })
  doctor: DoctorProfile;

  @Column({ nullable: true })
  doctorId: number;

  @Column({ nullable: true })
  hospitalId: number;
}