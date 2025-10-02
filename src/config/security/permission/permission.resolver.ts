/* eslint-disable @typescript-eslint/require-await */
import { Query, Resolver } from '@nestjs/graphql';
import { Permission } from './permission';

@Resolver(() => Permission)
export class PermissionResolver {
  // @UseGuards(PermissionsGuard)
  // @Permissions('permission_execute')
  @Query(() => [Permission], { nullable: true })
  async getPermissions(): Promise<Permission[] | undefined> {
    return [];
  }
}
