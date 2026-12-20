import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RepairCoeff, RepairCategory } from './entities/repair-coeff.entity';
import { RepairCoeffService } from './repair-coeff.service';
import { RepairCoeffResolver } from './repair-coeff.resolver';
import { RepairCoeffProfile } from './mapper/repair-coeff-profile';
import { registerEnumType } from '@nestjs/graphql';

registerEnumType(RepairCategory, {
  name: 'RepairCategory',
});

@Module({
  imports: [TypeOrmModule.forFeature([RepairCoeff])],
  providers: [RepairCoeffService, RepairCoeffResolver, RepairCoeffProfile],
  exports: [RepairCoeffService],
})
export class RepairCoeffModule {}
