import { BaseEntity } from "base.entity";
import { Column, Entity } from "typeorm";

@Entity('clinics')
export class Clinic extends BaseEntity{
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
    isDoctorClinic: boolean;

    @Column({

    })
    email: string;

    @Column()
    password: string;
}
