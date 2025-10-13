import { ApiProperty } from "@nestjs/swagger";
import { BaseEntity } from "base.entity";
import { User } from "src/users/entities/user.entity";
import { Column, Entity, JoinColumn, OneToOne } from "typeorm";

export enum Gender{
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

    @Column({nullable:true})
    profilePic: string;

    @Column({nullable:true})
    yearsOfExperience : string;

    @Column('text', { array: true ,nullable:true})
    primarySpecialization: string[]
    

    @Column('text', { array: true ,nullable:true})
    servicesTreatementOffered: string[]

    @Column('text', { array: true ,nullable:true})
    conditionTreatements: string[];
     
    @Column({ type: 'jsonb', nullable: true })
    education: DoctorEducation[];

     @Column({ nullable: false })
     userId: number;

    @OneToOne(() => User, user => user.doctorProfile)
    @JoinColumn({name: 'userId'}) 
    user: User;

}

