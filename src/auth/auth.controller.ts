import { Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login() {
    @Body() body: { email: string; password: string },
    const { email, password } = body;
    const result = await this.authService.validateUser(email, password);
    return result;
  }
}
