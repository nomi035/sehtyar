import { Injectable } from '@nestjs/common';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Appointment, AppointmentStatus } from './entities/appointment.entity';
import { Between, Repository } from 'typeorm';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment) private appointmentRepository: Repository<Appointment>,
  ) { }
  create(createAppointmentDto: CreateAppointmentDto) {
    return this.appointmentRepository.save(createAppointmentDto);
  }

  findOneByUserId(userId: number) {
    return this.appointmentRepository.find({
      where: {
        userId
      },
      relations: ['doctor', 'doctor.user']

    })

  }

  findAll() {
    return this.appointmentRepository.find();
  }
   findAllByClinic(id:number) {
    return this.appointmentRepository.find({
      where:{
        clinicId:id,
        isClinicAppointment:true
      }
    });
  }

  async getTotalAppointmentsCount(clinicId:number){
  
    const [count,revenue]=await Promise.all([
      this.appointmentRepository.count({
        where:{
          clinicId:clinicId,
          isClinicAppointment:true
        }
      }),
    this.appointmentRepository.sum("amount",{
      
        clinicId:clinicId,
        isClinicAppointment:true
      }
    )
    ])
    const monthWiseStats=await this.appointmentRepository
    .createQueryBuilder('a')
    .select([
      "TO_CHAR(a.appointmentDate, 'YYYY-MM') AS month",
      "SUM(a.amount) AS totalRevenue",
      "COUNT(a.id) AS totalAppointments"
    ])
    .where("a.clinicId = :clinicId AND a.isClinicAppointment = true", { clinicId })
    .groupBy("month")
    .orderBy("month", "ASC")
    .getRawMany();
    return {count,revenue,monthWiseStats};   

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

  async getDoctorAppointments(id: number) {
    return await this.appointmentRepository.find({
      where: { doctorId: id,
        user:{
          isDeleted:false
        }
        
       }, order: {
        createdAt: 'DESC'
      }
    })

  }

  async getDoctorFutureAppointments(id: number) {
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);
    const dayEnd = new Date()
    dayEnd.setHours(23, 59, 59, 999)

    const upcomingAppointments = await this.appointmentRepository.find({
      where: {
        doctorId: id,
        appointmentDate: Between(currentDate, dayEnd),
      },
      order: {
        appointmentDate: 'ASC'
      }
    })
    const result = await this.appointmentRepository
      .createQueryBuilder("appointment")
      .select("appointment.status", "status")
      .addSelect("COUNT(*)", "count")
      .where("appointment.appointmentDate BETWEEN :start AND :end", { start: currentDate, end: dayEnd })
      .groupBy("appointment.status")
      .getRawMany();

    return {
      upcomingAppointments,
      result
    }

  }
  async getPatientCompletedAppointments(id: number) {
    return await this.appointmentRepository.find({
      where: {
        status: AppointmentStatus.COMPLETED,
        userId: id
      },
      order: {
        createdAt: 'DESC'
      },
      relations: ['doctor', 'doctor.user']

    })
  }
  async getDoctorRecentAppointments(id: number) {
    return await this.appointmentRepository.find({
      where: {
        doctorId: id,
        status: AppointmentStatus.COMPLETED
      }
      , order: {
        createdAt: 'DESC'
      },
      take: 3


    })
  }
}

