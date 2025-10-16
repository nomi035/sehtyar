import { BaseEntity } from "base.entity";
import { User } from "src/users/entities/user.entity";
import { Column, Entity, OneToOne, JoinColumn } from "typeorm";

@Entity('receptionist_profiles')
export class ReceptionistProfile extends BaseEntity {

  @Column({ nullable: true })
  employeeId: string;

  @Column({ nullable: true })
  department: string;

  @Column({ nullable: true })
  shift: string;

  @Column({ nullable: true })
  hireDate: string;

  @Column({ nullable: true })
  salary: string;

  @Column({ nullable: true })
  userId: number;

  @OneToOne(() => User, (user) => user.receptionistProfile)
  @JoinColumn()
  user: User;

}