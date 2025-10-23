import { BaseEntity } from "base.entity";
import { DoctorProfile } from "src/doctor-profile/entities/doctor-profile.entity";
import { Column, Entity, JoinColumn, ManyToOne } from "typeorm";

@Entity('Hospital')
export class Hospital extends BaseEntity {
    @Column({
        nullable: true
    })
    name: string;

    @Column({
        nullable: true
    })
    address: string;

    @Column({
        nullable: true
    })
    phone: string;

    @Column({
        default: false
    })
    isClinic: boolean;


    @ManyToOne(() => DoctorProfile, (doctor) => doctor.availabilities, { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'doctorId' })
    doctor: DoctorProfile;

    @Column({ nullable: true })
    doctorId: number;



}
