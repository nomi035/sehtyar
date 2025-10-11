import { BaseEntity } from 'base.entity';
import { Column, Entity } from 'typeorm';
import { UserRole } from '../enum/user.enum';

@Entity('User')
export class User extends BaseEntity {
  @Column({nullable: true})
  name: string;
  @Column({nullable: true})
  password: string;
  @Column({nullable: true})
  email: string;

  @Column({nullable: true})
  phone: string;

  @Column({type: 'enum', enum: UserRole, default: UserRole.PATIENT})
  role: UserRole;

}

