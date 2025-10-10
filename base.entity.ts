import {
    PrimaryGeneratedColumn,
    Column,
    UpdateDateColumn,
    CreateDateColumn,
  } from 'typeorm';
 
 export abstract class BaseEntity  {

    @PrimaryGeneratedColumn()
    id :number;

    @Column({type :'boolean' ,default :true})
    isActive :boolean;

    @CreateDateColumn({type:'timestamptz',default:()=>'current_timestamptz'})
    createdAt: Date;

    @UpdateDateColumn({type:'timestamptz',default:()=>'current_timestamptz'})
    updatedAt: Date;
  }