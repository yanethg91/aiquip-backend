import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { GqlExecutionContext } from '@nestjs/graphql';
import { EXCLUDE_METHODS } from 'src/config/const/exclude-methods';
import { requestApi } from 'src/config/util/algorithm/algorithms';
import { excludeGraphqlMethods } from 'src/config/util/algorithm/graphql';

@Injectable()
export class PermissionsGuard implements CanActivate {
  VERIFY_TOKEN_QUERY = `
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
      this.VERIFY_TOKEN_QUERY,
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
