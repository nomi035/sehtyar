import { HttpException, Injectable } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';
import { DoctorProfileService } from 'src/doctor-profile/doctor-profile.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService:UsersService,
    private readonly jwtService:JwtService,
      private readonly doctorProfileService: DoctorProfileService, 
  ){}
  async login(createAuthDto: CreateAuthDto) {

    const user =await this.usersService.findOneByEmail(createAuthDto.email);
    if(user && user.password === createAuthDto.password) {

      return this.assignToken(user);
    }
    else{
      throw new HttpException("Invalid credentials", 401);
    }
  }

  async assignToken(user: any) {

    const payload = { username: user.email, userId: user.id,role:user.role };
       let doctorId: number | null = null;

    if (user.role === 'doctor'|| user.role === 'individual_doctor'|| user.role === 'clinic_doctor') {
      const doctorProfile = await this.doctorProfileService.findDoctorByUserId(user.id);
      doctorId = doctorProfile ? doctorProfile.id : null;
    }
    return {
      access_token: this.jwtService.sign(payload),
      id: payload.userId,
      role: payload.role,
      email:payload.username  ,
         ...(doctorId && { doctorId }),
    };
  }
}
