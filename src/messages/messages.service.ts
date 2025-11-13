import { Injectable } from '@nestjs/common';
import { CreateMessageDto } from './dto/create-message.dto';
import { UpdateMessageDto } from './dto/update-message.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Message } from './entities/message.entity';
import { Repository } from 'typeorm';

@Injectable()
export class MessagesService {
    constructor(@InjectRepository(Message) private messageRepository: Repository<Message>) {}
  create(createMessageDto: CreateMessageDto) {
    return this.messageRepository.save(createMessageDto);
  }

  findAll() {
    return this.messageRepository.find();
  }

  findOne(id: number) {
    return this.messageRepository.findOneBy({id})
  }

  update(id: number, updateMessageDto: UpdateMessageDto) {
    return this.messageRepository.update(id, updateMessageDto);
  }

  remove(id: number) {
    return this.messageRepository.delete(id);
  }

  findbysender(senderId:number,receiverId:number){
    return this.messageRepository.find({
      where: [
      {
        sendBy: { id: senderId },
        receivedBy: { id: receiverId },
      },
      {
        sendBy: { id: receiverId },
        receivedBy: { id: senderId },
      },
    ],

      relations: ['sendBy', 'receivedBy'],
      select: {sendBy:{fullName:true,id:true,isOnline:true},receivedBy:{fullName:true,id:true,isOnline:true},id:true,messageBody:true,createdAt:true,updatedAt:true,isActive:true},

      order: {
        createdAt: 'ASC',
      },
    });
     }
}
