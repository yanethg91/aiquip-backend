/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { GqlExecutionContext } from '@nestjs/graphql';
import { requestApi } from '../util/algorithm/algorithms';

/**
 * Guard de autenticación GraphQL de los módulos SITALL.
 * Con WITH_SECURITY != 'true' permite el paso (modo desarrollo/local),
 * igual que PermissionsGuard. Con seguridad activa delega la verificación
 * del token en el microservicio AISecurity.
 */
@Injectable()
export class GqlAuthGuard implements CanActivate {
  verifyTokenQuery = `
  query verifyToken($permissions: [String!]!){
      verifyToken(permissions: $permissions)
  }`;

  constructor(
    private readonly reflector: Reflector,
    private readonly configService: ConfigService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    if (process.env.WITH_SECURITY !== 'true') {
      return true;
    }
    const ctx = GqlExecutionContext.create(context);
    const headers = ctx.getContext().req.headers;
    const aiSecurityDir = this.configService.get('AISECURITY_API_DIR');
    const permissions =
      this.reflector.get<string[]>('permissions', context.getHandler()) ?? [];
    const variables = { permissions };
    try {
      const apiResponse: any = await requestApi(
        aiSecurityDir,
        this.verifyTokenQuery,
        headers,
        variables,
      );
      const { verifyToken } = apiResponse;
      if (!verifyToken) {
        throw new UnauthorizedException(
          'Usted no tiene permisos para acceder a esta operación',
        );
      }
      return verifyToken;
    } catch (e) {
      throw new UnauthorizedException('Token inválido o expirado');
    }
  }
}
