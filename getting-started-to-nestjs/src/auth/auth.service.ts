import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dtos/createUser.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import * as argon from 'argon2';

@Injectable()
export class AuthService {
  constructor(private readonly PrismaService: PrismaService) {}
  async SignUp(userData: CreateUserDto) {
    //checking if user already exist
    const existingUser = await this.PrismaService.user.findUnique({
      where: {
        email: userData.email,
      },
    });
    if (existingUser) {
      throw new HttpException('User already exist', HttpStatus.BAD_REQUEST);
    }

    //hasing the user user password
    const hashedPassword = await argon.hash(userData.password);
    const user = await this.PrismaService.user.create({
      data: {
        email: userData.email,
        password: hashedPassword,
        name: userData.name,
      },
    });
    return user;
  }
}
