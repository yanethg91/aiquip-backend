import { Module } from '@nestjs/common';
import { DepreciationService } from './depreciation.service';
import { DepreciationResolver } from './depreciation.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from 'src/config/type-orm/datasource.module';
import { Depreciation } from './entities/depreciation.entity';
import { DepreciationProfile } from './mapper/depreciation-profile';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([Depreciation])],
  providers: [DepreciationResolver, DepreciationService, DepreciationProfile],
})
export class DepreciationModule {}
