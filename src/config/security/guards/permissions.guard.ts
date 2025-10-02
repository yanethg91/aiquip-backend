/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable unused-imports/no-unused-vars */
/* eslint-disable @typescript-eslint/explicit-function-return-type */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/await-thenable */
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { GqlExecutionContext } from '@nestjs/graphql';
import { EXCLUDE_METHODS } from '../../const/exclude-methods';
import { requestApi } from '../../util/algorithm/algorithms';
import { excludeGraphqlMethods } from '../../util/algorithm/graphql';

@Injectable()
export class PermissionsGuard implements CanActivate {
  verifyTokenQuery = `
  query verifyToken($permissions: [String!]!){
      verifyToken(permissions: $permissions)
  }`;

  constructor(
    private readonly reflector: Reflector,
    private readonly configService: ConfigService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    if (await this.reserveUrl(context)) {
      return true;
    }
    return process.env.WITH_SECURITY !== 'true'
      ? this.noSec(context)
      : await this.withSecurity(context);
  }

  reserveUrl(context: ExecutionContext) {
    const ctx = GqlExecutionContext.create(context);
    const body = ctx.getContext().req.body;
    return excludeGraphqlMethods(body['query'], EXCLUDE_METHODS);
  }

  noSec(context: ExecutionContext) {
    return true;
  }

  async withSecurity(context: ExecutionContext) {
    const ctx = GqlExecutionContext.create(context);
    const headers = ctx.getContext().req.headers;
    const aiSecurityDir = this.configService.get('AISECURITY_API_DIR');
    const permissions = this.reflector.get<string[]>(
      'permissions',
      context.getHandler(),
    );
    const variables = {
      permissions: permissions ? permissions : [],
    };
    const apiResponse: any = await requestApi(
      aiSecurityDir,
      this.verifyTokenQuery,
      headers,
      variables,
    );
    const { verifyToken } = apiResponse;
    if (!verifyToken)
      throw new UnauthorizedException(
        'Usted no tiene permisos para acceder a esta operación',
      );
    return verifyToken;
  }
}
