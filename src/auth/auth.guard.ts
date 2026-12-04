// oxlint-disable no-unused-vars
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    // Provar hämta token från cookies -> om den inte finns felmeddelande med unauthorized
    const token = request.cookies?.access_token;

    if (!token) {
      throw new UnauthorizedException('Token hittades inte...');
    }

    try {
      const payload = await this.jwtService.verifyAsync(token, {
        secret: process.env.JWT_SECRET,
      });
      
      request.user = payload;
    } catch (error) {
      throw new UnauthorizedException('Ogiltig token eller utgången!');
    }
    return true;
  }
}
