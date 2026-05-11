import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private configService: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const token = request.headers['token'];

    if (!token) {
      throw new UnauthorizedException('Unauthorized, please login');
    }

    try {
      const decoded = jwt.verify(token as string, this.configService.get<string>('jwt.secret') as string) as any;

      if (decoded.id) {
        if (!request.body) {
          request.body = {};
        }
        request.body.userId = decoded.id;
        request.user = { id: decoded.id }; // Also attach to request object
        return true;
      } else {
        throw new UnauthorizedException('Unauthorized, please login');
      }
    } catch (error) {
      throw new UnauthorizedException(error.message || 'Unauthorized, please login');
    }
  }
}
