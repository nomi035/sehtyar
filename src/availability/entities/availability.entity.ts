import { BaseEntity } from "base.entity";
import { on } from "events";
import { DoctorProfile } from "src/doctor-profile/entities/doctor-profile.entity";
import { Column, Entity, ManyToOne, JoinColumn } from "typeorm";

@Entity('availabilities')
export class Availability extends BaseEntity {
 
  @Column({nullable: true}) 
  dayOfWeek: string;

  @Column({ nullable: true })
  startTime: string;

  @Column({ nullable: true })
  endTime: string;

  @ManyToOne(() => DoctorProfile , (doctor) => doctor.availabilities , { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'doctorId' })
  doctor: DoctorProfile;

  @Column({ nullable: true })
  doctorId: number;

}