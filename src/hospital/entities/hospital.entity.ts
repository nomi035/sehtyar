import { BaseEntity } from "base.entity";
import { Column, Entity } from "typeorm";

@Entity('Hospital')
export class Hospital extends BaseEntity{
    @Column({
        nullable:true
    })
    name:string;

    @Column({
        nullable:true   
    })
    address:string;

    @Column({
        nullable:true
    })
    phone:string;

    @Column({
        default:false
    })
    isClinic:boolean;
}
