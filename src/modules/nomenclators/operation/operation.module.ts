import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Operation } from './operation.entity';
import { OperationService } from './operation.service';
import { OperationResolver } from './operation.resolver';
import { UomModule } from '../../uom/uom.module';

@Module({
  imports: [TypeOrmModule.forFeature([Operation]), UomModule],
  providers: [OperationService, OperationResolver, UomModule],
  exports: [OperationService],
})
export class OperationModule {}
