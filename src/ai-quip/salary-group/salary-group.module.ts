import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SalaryGroup } from './entities/salary-group.entity';
import { SalaryGroupService } from './salary-group.service';
import { SalaryGroupResolver } from './salary-group.resolver';
import { SalaryGroupProfile } from './mapper/salary-group-profile';

@Module({
  imports: [TypeOrmModule.forFeature([SalaryGroup])],
  providers: [SalaryGroupService, SalaryGroupResolver, SalaryGroupProfile],
  exports: [SalaryGroupService],
})
export class SalaryGroupModule {}
