import { Args, Context, Field, ID, InputType, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { User, LoginResult } from './entities/user.entity';
import { PaginateDTO } from '../common/dto/paginate.dto';

@ObjectType('UserPage')
export class UserPage {
  @Field(() => Int)
  count: number;

  @Field(() => [User], { nullable: 'items' })
  items: User[];
}

@InputType()
export class LoginInput {
  @Field(() => String)
  username: string;

  @Field(() => String)
  password: string;
}

@InputType()
export class RegisterInput {
  @Field(() => String)
  username: string;

  @Field(() => String)
  password: string;

  @Field(() => String, { nullable: true })
  email?: string;

  @Field(() => String, { nullable: true })
  fullName?: string;

  @Field(() => String, { nullable: true })
  role?: string;

  @Field(() => String, { nullable: true })
  legalPersonId?: string;
}

@Resolver(() => User)
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => LoginResult, { name: 'login', nullable: true })
  async login(@Args('input') input: LoginInput) {
    return this.authService.login(input.username, input.password);
  }

  @Mutation(() => User, { name: 'registerUser' })
  async registerUser(@Args('input') input: RegisterInput) {
    return this.authService.register(input);
  }

  @Query(() => User, { name: 'me', nullable: true })
  async me(@Context() context: any) {
    const authUser = context?.req?.user;
    if (!authUser?.userId) return null;
    return this.authService.me(authUser.userId);
  }

  /** Valida el token de sesion; con `permissions` comprueba el nivel del rol (RF-INF-16). */
  @Query(() => Boolean, { name: 'verifyToken', nullable: true })
  async verifyToken(
    @Context() context: any,
    @Args('permissions', { nullable: true, type: () => [String] }) permissions?: string[],
  ): Promise<boolean> {
    const authUser = context?.req?.user;
    if (!authUser?.userId) return false;
    const full = await this.authService.me(authUser.userId);
    if (!full || !full.isActive) return false;
    if (!permissions?.length) return true;
    if (full.role === 'ADMIN') return true;
    // Los roles no administradores tienen visibilidad de lectura (RNF-01):
    // solo se conceden permisos de consulta.
    return permissions.every((p) => p.endsWith('_list') || p.endsWith('_get'));
  }

  /** Rol del usuario autenticado (RF-INF-16, RNF-09). */
  @Query(() => String, { name: 'getUserRole', nullable: true })
  getUserRole(@Context() context: any): string | null {
    return context?.req?.user?.role ?? null;
  }

  @Query(() => UserPage, { name: 'users' })
  async users(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.authService.usersPaginated(paginationDto);
  }
}
