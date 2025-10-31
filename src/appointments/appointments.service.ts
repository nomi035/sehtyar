import { Injectable } from '@nestjs/common';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Appointment, AppointmentStatus } from './entities/appointment.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment) private appointmentRepository: Repository<Appointment>,
  ) {}
  create(createAppointmentDto: CreateAppointmentDto) {
    return this.appointmentRepository.save(createAppointmentDto);
  }

   findOneByUserId(userId: number) {
   return this.appointmentRepository.find({
        where:{
          userId
        },
       relations:['doctor','doctor.user','prescriptions']

   })
  
  }

  findAll() {
    return this.appointmentRepository.find();
  }
  

  findOne(id: number) {
    return this.appointmentRepository.findOne({ where: { id } });
  }

  update(id: number, updateAppointmentDto: UpdateAppointmentDto) {
    return this.appointmentRepository.update(id, updateAppointmentDto);   
  }

  remove(id: number) {
    return this.appointmentRepository.delete(id);
  }

  async getDoctorAppointments(id:number){
    return await this.appointmentRepository.find({where:{doctorId:id},order:{
      createdAt:'DESC'
    }})
  }

async getDoctorFutureAppointments(id: number) {
  const currentDate = new Date();
  currentDate.setHours(0, 0, 0, 0);

  return await this.appointmentRepository
    .createQueryBuilder('appointment')
    .leftJoinAndSelect('appointment.doctor', 'doctor')
    .where('appointment.doctorId = :doctorId', { doctorId: id })
    .andWhere('appointment.appointmentDate >= :currentDate', {
      currentDate: currentDate.toISOString().split('T')[0],
    })
    .orderBy('appointment.appointmentDate', 'ASC')
    .getMany();
}
async getPatientCompletedAppointments(id:number){
  return await this.appointmentRepository.find({
    where:{
      status:AppointmentStatus.COMPLETED,
      userId:id
    },
    order:{
      createdAt:'DESC'
    },
    relations:['doctor',]

  })
}
async getDoctorRecentAppointments(id:number){
  return await this.appointmentRepository.find({
    where:{
      doctorId:id,
      status:AppointmentStatus.COMPLETED
    }
    ,order:{
      createdAt:'DESC'
    },
    take:3
    

  })
}
}

