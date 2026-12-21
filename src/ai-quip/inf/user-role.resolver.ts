import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { UserRoleDto } from './dto/user-role.dto';
import { CreateUserRoleInput } from './dto/create-user-role.input';
import { UpdateUserRoleInput } from './dto/update-user-role.input';
import { PaginationUserRoleDto } from './dto/pagination-user-role.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { UserRoleService } from './user-role.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { UserRoleDtoPaginateOutDto } from './dto/userroledto-paginate-out.dto';

@Resolver(() => UserRoleDto)
@UseGuards(PermissionsGuard)
export class UserRoleResolver {
  constructor(private readonly service: UserRoleService) {}

  @Mutation(() => UserRoleDto)
  async createUserRole(
    @Args('input') input: CreateUserRoleInput,
  ): Promise<UserRoleDto> {
    return this.service.create(input);
  }

  @Query(() => UserRoleDtoPaginateOutDto)
  async userRoles(
    @Args('args', { nullable: true }) args: PaginationUserRoleDto,
  ): Promise<UserRoleDtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationUserRoleDto());
  }

  @Query(() => UserRoleDto, { nullable: true })
  async userRole(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<UserRoleDto | null> {
    return this.service.findById(id);
  }

  @Query(() => [UserRoleDto])
  async userRolesByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<UserRoleDto[]> {
    return this.service.findByEntityAndYear(entityCode, year);
  }

  @Mutation(() => UserRoleDto)
  async updateUserRole(
    @Args('input') input: UpdateUserRoleInput,
  ): Promise<UserRoleDto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteUserRole(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
