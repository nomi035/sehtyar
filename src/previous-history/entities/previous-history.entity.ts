import { BaseEntity } from 'base.entity';
import { PatientProfile } from 'src/patient-profile/entities/patient-profile.entity';
import { User } from 'src/users/entities/user.entity';
import { Column, Entity, JoinColumn, OneToOne } from 'typeorm';

@Entity('previous_medical_history')
export class PreviousMedicalHistory extends BaseEntity {
  @Column('simple-array',{nullable: true })
  reportsFiles: string[];

  @Column('simple-array',{ nullable: true })
  surgeriesFiles: string[];

  @Column({ nullable: true })
  patientId: number;

  @OneToOne(() => User, (user) => user.previousHistories, {
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  user: User;
}
