import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { UserRole } from './user-role.entity';
import { UserRoleService } from './user-role.service';
import { CreateUserRoleInput, UpdateUserRoleInput } from './user-role.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('UserRolePage')
export class UserRolePage {
  @Field(() => Int)
  count: number;

  @Field(() => [UserRole], { nullable: 'items' })
  items: UserRole[];
}

@Resolver(() => UserRole)
export class UserRoleResolver {
  constructor(private readonly service: UserRoleService) {}


  @Query(() => UserRolePage, { name: 'userRoles' })
  async userRoles(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => UserRole, { name: 'createUserRole' })
  async createUserRole(@Args('createUserRole') input: CreateUserRoleInput) {
    return this.service.create(input);
  }

  @Mutation(() => UserRole, { name: 'updateUserRole' })
  async updateUserRole(@Args('updateUserRole') input: UpdateUserRoleInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteUserRole' })
  async deleteUserRole(@Args('id', { type: () => [ID], nullable: true }) id: string[]) {
    return this.service.remove(id ?? []);
  }
}
