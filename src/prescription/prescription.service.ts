import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePrescriptionDto } from './dto/create-prescription.dto';
import { UpdatePrescriptionDto } from './dto/update-prescription.dto';
  import { Appointment,AppointmentStatus } from 'src/appointments/entities/appointment.entity';
  import { User } from 'src/users/entities/user.entity';
  import { Prescription } from './entities/prescription.entity';

@Injectable()
export class PrescriptionService {
 constructor(
    @InjectRepository(Prescription)
    private readonly prescriptionRepository: Repository<Prescription>,
   
  ) {}
async  create(createPrescriptionDto: CreatePrescriptionDto) {
    const {userId, appointmentId, ...data} = createPrescriptionDto;
    const prescription=this.prescriptionRepository.create({...data,user:{id:userId},appointment:{id:appointmentId}});
    const savedPrescription=await this.prescriptionRepository.save(prescription);
await this.prescriptionRepository.manager.getRepository(Appointment).update(appointmentId, { status: AppointmentStatus.COMPLETED },);
    return savedPrescription; 
  }
  
  findPrescriptionsByUserId(userId: number) {
    return this.prescriptionRepository.find({where:{user:{id:userId}}});
  }

  findAll() {
    return this.prescriptionRepository.find({relations:['user','appointment']});
  }

 findOne(id: number) {
  return this.prescriptionRepository.findOne({
    where: { id },
    relations: ['user', 'appointment'],
  });
}
  update(id: number, updatePrescriptionDto: UpdatePrescriptionDto) {
    return  this.prescriptionRepository.update(id, updatePrescriptionDto);
  }

  async remove(id: number) {
    const prescription=await this.prescriptionRepository.findOne({where:{id}});
    if(!prescription) return null;
    await this.prescriptionRepository.delete(id);
   return { message: 'Prescription deleted successfully' };
  }
}
