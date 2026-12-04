import { Injectable } from "@nestjs/common";
import { UsersService } from "../users/users.service";
import * as bcrypt from "bcryptjs";
import { JwtService } from "@nestjs/jwt";
import { User } from "../users/entities/user.entity";

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}
// Validera användare som försöker logga in
  async validateUser(
    email: string,
    password: string,
  ): Promise<{ status: boolean; payload?: User; message?: string } | null> {

    // Försöker först hitta användaren genom eposten
    const user = await this.usersService.findByEmail(email);

    // Om användaren finns och det angivna lösenordet matchar med det hashade lösenordet i db
    if (user && (await bcrypt.compare(password, user.password_hash))) {
      return { status: true, message: "Inloggningen lyckades"};
    } else {
      return { status: false, message: "Felaktig epost eller lösenord." };
    }
  }


}
