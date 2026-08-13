import { Module } from '@nestjs/common';
import { CoefficientResolver } from './coefficient.resolver';
import { CoefficientService } from './coefficient.service';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Coefficient, CoefficientType } from './entities/coefficient.entity';
import { CoefficientProfile } from './mapper/coefficient-profile';
import { registerEnumType } from '@nestjs/graphql';

registerEnumType(CoefficientType, {
  name: 'CoefficientType',
});

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([Coefficient])],
  providers: [CoefficientResolver, CoefficientService, CoefficientProfile],
})
export class CoefficientModule {}
