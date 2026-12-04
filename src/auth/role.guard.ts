import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class RoleGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  // Säkerställ auktorisering via roll
  canActivate(context: ExecutionContext): boolean | Promise<boolean> {

    // HTTP-anropet som görs till servern
    const request = context.switchToHttp().getRequest();

    // Plockar ut användarensom gjorde anropet
    const user = request.user;

    // Om användaren inte är admin så genereras felmeddelande pga skyddad route
    if (user?.role !== 'Admin') {
      throw new ForbiddenException('Inte behörig!');
    }
    // Om användaren är admin så returneras bara true, vilket ger access
    return true;
  }
}
