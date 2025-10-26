import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { Reflector } from '@nestjs/core';
import { GqlExecutionContext } from '@nestjs/graphql';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const ctx = GqlExecutionContext.create(context);
    const roles: string[] = this.reflector.get<string[]>(
      'roles',
      context.getHandler(),
    );
    const headers = ctx.getContext().req.headers;
    const user = headers.user;
    if (!user) {
      throw new UnauthorizedException('Usuario inválido');
    }
    console.log(user);
    const userRoles: string[] = headers.user.roles;

    return headers.user.roles && roles.some((x) => userRoles.includes(x));
  }
}
