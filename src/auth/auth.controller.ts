import {
  Controller,
  Post,
  HttpCode,
  HttpStatus,
  Res,
  Body,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import type { Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // Loggar in användare och skapar samt sätter jwt-token i cookies
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(
    @Body() loginDto: LoginDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    // Hämtar in token och användarobjektet från servicens metod login
    const { accessToken, user } = await this.authService.login(loginDto);

    // Sätter cookie med token och maxtiden i webbläsaren
    res.cookie('access_token', accessToken, {
      httpOnly: true, // Förhindrar cross-site scripting, går inte nå cookien via javascript
      secure: process.env.NODE_ENV === 'production', // HTTPS
      sameSite: 'lax', // Cookien går bara att skickas med från samma domän i anrop, ej externa webbplatser, jag uppgav den publika webbplatsen (dotenv-fil) som okej i enableCors
      maxAge: 10 * 60 * 60 * 1000, // 10 timmar
    });

// Returnerar meddelande och användarobjektet (utan lösenordet!)
    return {
      message: 'Inloggning lyckad',
      user,
    };
  }
}
