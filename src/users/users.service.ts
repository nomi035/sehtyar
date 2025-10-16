import { HttpException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private readonly usersRepository: Repository<User>,
  ){}
  create(createUserDto: CreateUserDto) {

    if(createUserDto.password !== createUserDto.confirmPassword){
      throw new HttpException("Password and Confirm Password do not match", 400);
    }
    return this.usersRepository.save(createUserDto);
  }

  findAll() {
    return this.usersRepository.find();
  }

  findOne(id: number) {
    return this.usersRepository.findOne({ where: { id } });
  }
 

  update(id: number, updateUserDto: UpdateUserDto) {
    return this.usersRepository.update(id, updateUserDto);
  }

  remove(id: number) {
     this.usersRepository.delete(id);
     return {message: "User deleted successfully"};
  }

  async findOneByEmail(email: string){
    return this.usersRepository.findOne({ where: { email } });
  }
}


