import { HttpException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { UserRole } from './enum/user.enum';


@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly usersRepository: Repository<User>,
  ) { }
  create(createUserDto: CreateUserDto) {


    return this.usersRepository.save(createUserDto);
  }

  findAll(role?: UserRole) {
    return this.usersRepository.find({
      where: {
        role: role
      }
    });
  }
   findByClinic(role?: UserRole, clinicId?: number) {
    return this.usersRepository.find({
      where: {
        role: role,
        clinicId
      }
    });
  }

  async findOne(id: number) {
    return await this.usersRepository.findOne({ where: { id }, relations: ['patientProfile'] });
  }

  async getClinicUsersCount(clinicId: number) {
    const [doctorsCount,patientCount] = await Promise.all([await this.usersRepository.count({
      where:{
        role: UserRole.DOCTOR,
        clinicId: clinicId
      }
    }),await this.usersRepository.count({
      where:{
        role: UserRole.PATIENT,
        clinicId: clinicId
      }
    })
    ])
    return { doctorsCount,patientCount };
  }



  update(id: number, updateUserDto: UpdateUserDto) {
    return this.usersRepository.update(id, updateUserDto);
  }

  async remove(id: number) {
    const user = await this.usersRepository.findOne({ where: { id } });

    if (!user) {
      return { message: `User with ID ${id} not found.` };
    }

    try {
      await this.usersRepository.delete(id);
      return { message: `User with ID ${id} deleted successfully.` };
    } catch (error) {
      if (error.code === '23503') {
        return {
          message: `Cannot delete user with ID ${id} because it is linked to other records (e.g., appointments).`,
        };
      }

      return { message: 'Something went wrong while deleting the user.' };
    }
  }
  async softDelete(id: number) {
    const user = await this.usersRepository.findOne({ where: { id } });

    user!.isDeleted = true;

    return this.usersRepository.save(user!);
  }

  async findOneByEmail(email?: string, number?: string) {
    return this.usersRepository.findOne({
      where: [{
        email
      },
      {
        phoneNumber: email
      }]

    });
  }

  async findOneByEmailOrNumber(email?: string, number?: string) {
    return this.usersRepository.findOne({
      where: [{
        email
      },
      {
        phoneNumber: number
      }]

    });
  }

  async updateSocketId(socketId: string, userId: number) {
    const user = await this.usersRepository.findOne({ where: { id: userId } });
    if (!user) throw new Error(`User ${userId} not found`);
    user.socketId = socketId;
    user.isOnline = true;
    await this.usersRepository.save(user);

  }

  async userDisconnect(id: string) {
    const user = await this.usersRepository.findOne({ where: { socketId: id } });
    if (user) {
      user.isOnline = false
      return await this.usersRepository.save(user)
    }
  }
  async findPatientsByDoctorId(doctorId: number, userId: number) {
    return this.usersRepository.find({
      where: [{
        isDeleted: false,
        appointments: {
          doctorId: doctorId
        }
      },
      {
        isDeleted: false,
        createdBy: {
          id: userId
        }
      }

      ],
      relations: {
        patientProfile: true
      },
      order: {
        createdAt: 'DESC'
      }
    });
  }
}


