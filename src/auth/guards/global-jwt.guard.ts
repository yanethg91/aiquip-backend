import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { parse, visit } from 'graphql';
import * as jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET ?? 'aiquip-super-secret-change-me';

/**
 * Operaciones publicas: no requieren token JWT (RF-INF-16).
 * - login / registerUser: bootstrap de sesion y registro.
 * - __schema / __type / __typename: introspeccion de GraphQL.
 */
const PUBLIC_OPERATIONS = new Set([
  'login',
  'registerUser',
  '__schema',
  '__type',
  '__typename',
]);

/**
 * Guard JWT global (RF-INF-16 / RNF-01): exige un token JWT valido en todas
 * las operaciones salvo las publicas y adjunta el usuario al contexto
 * (req.user = { userId, username, role, legalPersonId }).
 * Comportamiento controlado por AUTH_REQUIRED:
 *  - AUTH_REQUIRED=true (modo seguro, por defecto): bloquea con 401 si no
 *    hay token valido.
 *  - AUTH_REQUIRED=false (compatibilidad): valida el token si viene y deja
 *    pasar, manteniendo el acceso anonimo del frontend heredado.
 */
@Injectable()
export class GqlJwtAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const required = (process.env.AUTH_REQUIRED ?? 'true') === 'true';
    const ctx = GqlExecutionContext.create(context);
    const req = ctx.getContext().req;
    const rootFields = this.extractRootFields(req?.body);
    // Solo operaciones publicas (p. ej. login aislado): sin exigencia.
    if (rootFields.length > 0 && rootFields.every((f) => PUBLIC_OPERATIONS.has(f))) {
      return true;
    }
    if (!required) {
      // Modo compatibilidad: valida el token si viene, no bloquea.
      this.attachUser(req, false);
      return true;
    }
    this.attachUser(req, true);
    return true;
  }

  /** Verifica el header Authorization y adjunta req.user; opcionalmente bloquea. */
  private attachUser(req: any, strict: boolean): void {
    const header: string = req?.headers?.authorization ?? '';
    const token = header.startsWith('Bearer ') ? header.slice(7).trim() : null;
    if (!token) {
      if (strict) {
        throw new UnauthorizedException('Token requerido: operacion protegida por permisos (RF-INF-16)');
      }
      return;
    }
    try {
      const payload = jwt.verify(token, JWT_SECRET) as any;
      req.user = {
        userId: payload.sub,
        username: payload.username,
        role: payload.role,
        legalPersonId: payload.legalPersonId,
      };
    } catch (e) {
      if (strict) {
        throw new UnauthorizedException('Token invalido o expirado (RF-INF-16)');
      }
    }
  }

  /**
   * Extrae los campos raiz de la operacion GraphQL recibida usando el parser
   * oficial. Devuelve ['__invalid'] si el documento no se puede parsear
   * (GraphQL devolvera el error de sintaxis por su cuenta).
   */
  private extractRootFields(body: any): string[] {
    const query: string | undefined = body?.query;
    if (!query) return ['__anonymous'];
    try {
      const doc = parse(query);
      const names: string[] = [];
      visit(doc, {
        OperationDefinition: {
          enter: (node) => {
            for (const sel of node.selectionSet.selections) {
              if (sel.kind === 'Field') names.push(sel.name.value);
            }
            return false; // no descender: solo campos raiz
          },
        },
      });
      return names.length > 0 ? names : ['__anonymous'];
    } catch {
      return ['__invalid'];
    }
  }
}
