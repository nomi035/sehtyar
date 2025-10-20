import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { UsersModule } from 'src/users/users.module';
import { JwtStrategy } from './strategy/jwt.strategy';

@Module({
  imports:[JwtModule.register({
    secret: process.env.JWT_SECRET as string || 'e2c3bb6a81c7a2b6568816ac20ea4a8acec2cf0349692a7e503429bb20c0',
    signOptions: { expiresIn: '40d' },

  }),UsersModule],
  controllers: [AuthController],
  providers: [AuthService,JwtStrategy],
  exports:[AuthService]
  
})
export class AuthModule {}
