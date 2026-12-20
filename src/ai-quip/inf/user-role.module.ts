import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserRole } from './entities/user-role.entity';
import { UserRoleService } from './user-role.service';
import { UserRoleResolver } from './user-role.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([UserRole])],
  providers: [UserRoleService, UserRoleResolver],
  exports: [UserRoleService],
})
export class UserRoleModule {}
