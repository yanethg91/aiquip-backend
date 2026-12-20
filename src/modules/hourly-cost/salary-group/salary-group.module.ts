import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SalaryGroup } from './salary-group.entity';
import { SalaryGroupService } from './salary-group.service';
import { SalaryGroupResolver } from './salary-group.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([SalaryGroup])],
  providers: [SalaryGroupService, SalaryGroupResolver],
  exports: [SalaryGroupService],
})
export class SalaryGroupModule {}
