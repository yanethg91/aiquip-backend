import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvOperatorAssignment } from './entities/inv-operator-assignment.entity';
import { InvOperatorAssignmentService } from './inv-operator-assignment.service';
import { InvOperatorAssignmentResolver } from './inv-operator-assignment.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([InvOperatorAssignment])],
  providers: [InvOperatorAssignmentService, InvOperatorAssignmentResolver],
  exports: [InvOperatorAssignmentService],
})
export class InvOperatorAssignmentModule {}
