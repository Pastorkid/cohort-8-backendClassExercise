import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dtos/createUser.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import * as argon from 'argon2';
import { LoginDto } from './dtos/loginUser.dto.js';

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

  async LoginUser(loginPayload: LoginDto) {
    //check if user exist
    const exitingUser = await this.PrismaService.user.findUnique({
      where: {
        email: loginPayload.email,
      },
    });
    if (!exitingUser) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }

    // check if password is correct
    const passwordMatch = await argon.verify(
      exitingUser.password,
      loginPayload.password,
    );
    if (!passwordMatch) {
      throw new HttpException('Password is incorrect', HttpStatus.UNAUTHORIZED);
    }
    return exitingUser;
    //if correct generated acess token and a refresh authentication token
  }
}
