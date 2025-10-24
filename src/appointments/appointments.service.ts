import { Injectable } from '@nestjs/common';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Appointment } from './entities/appointment.entity';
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
}
