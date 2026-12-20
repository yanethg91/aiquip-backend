import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { AuthGuard } from '@nestjs/passport';

/**
 * Guard de autenticación opcional: si AUTH_REQUIRED=true exige token JWT;
 * en modo normal valida el token si está presente pero no bloquea,
 * manteniendo la compatibilidad con el frontend actual (RF-INF-16).
 */
@Injectable()
export class OptionalJwtAuthGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const required = (process.env.AUTH_REQUIRED ?? 'false') === 'true';
    if (!required) return true;
    return new (AuthGuard('jwt'))().canActivate(context) as boolean;
  }
}

@Injectable()
export class GqlCurrentUser {
  static from(context: ExecutionContext): any {
    const ctx = GqlExecutionContext.create(context);
    return ctx.getContext().req?.user ?? null;
  }
}
