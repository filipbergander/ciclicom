import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  // Validera användare som försöker logga in genom eposten och lösenordet
  async validateUser(email: string, password: string) {
    // Försöker först hitta användaren genom eposten
    const user = await this.usersService.findByEmail(email);

    // Om användaren inte finns -> felmeddelanden
    if (!user) {
      throw new UnauthorizedException('Felaktig epost eller lösenord.');
    }
    // Validera lösenordet med som finns i databasen, det hashade
    const validPassword = await bcrypt.compare(password, user.password_hash);

    // Felmeddelande om lösenorden inte stämmer överens
    if (!validPassword) {
      throw new UnauthorizedException('Felaktig epost eller lösenord.');
    }

    // returnerar användaren utan lösenordet
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      created_at: user.created_at,
      updated_at: user.updated_at,
    };
  }

  // Loggar in användaren och skapar JWT-token
  async login(loginDto: LoginDto) {
    // Validera användaren
    const user = await this.validateUser(loginDto.email, loginDto.password);

    // Skapar payload för jwt med användarens epost,id och roll
    const payload = { email: user.email, sub: user.id, role: user.role };

    // Skapar jwt med payloaden och secret-key i dotenv-filen samt anger utgångstiden för token
    const accessToken = await this.jwtService.signAsync(payload, {
      secret: process.env.JWT_SECRET,
      expiresIn: (process.env.JWT_EXPIRES_IN || '10h') as any,
    });

    // Skickar tillbaka token och användaren utan lösenordet
    return {
      accessToken,
      user,
    };
  }
}
