import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { CreateUserDto } from './dtos/createUser.dto.js';
import { LoginDto } from './dtos/loginUser.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  async SignUp(@Body() createUserDto: CreateUserDto) {
    return await this.authService.SignUp(createUserDto);
  }

  @Post('login')
  async Login(@Body() loginDto: LoginDto) {
    return await this.authService.LoginUser(loginDto);
  }
}
