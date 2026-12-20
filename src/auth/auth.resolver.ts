import { Args, Field, ID, InputType, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { User, LoginResult } from './entities/user.entity';
import { OptionalJwtAuthGuard } from './guards/optional-jwt.guard';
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
@UseGuards(OptionalJwtAuthGuard)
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
  async me() {
    return null;
  }

  @Query(() => UserPage, { name: 'users' })
  async users(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.authService.usersPaginated(paginationDto);
  }
}
