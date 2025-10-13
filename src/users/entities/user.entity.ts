import { BaseEntity } from "base.entity";
import { DoctorProfile } from "src/doctor-profile/entities/doctor-profile.entity";
import { Column, Entity, OneToOne } from "typeorm";

export enum Genders{
    MALE = 'male',
    FEMALE = 'female',
}

@Entity('User')
export class User extends BaseEntity {

    @Column({nullable:true})
     fullName: string;

     @Column({type: 'enum', enum: Genders, nullable:true})
     gender: Genders;

     @Column({nullable:true})
     country : string;

     @Column({nullable:true})
     city : string;

     @Column({nullable:true})
     email : string;

     @Column({nullable:true})
     phoneNumber : string;

     @Column({nullable:true})
     password : string;

     @Column({nullable:true})
     confirmPassword : string;


    @OneToOne(() => DoctorProfile, (doctorProfile) => doctorProfile.user, {
    cascade: true,
  })
    doctorProfile: DoctorProfile

}
