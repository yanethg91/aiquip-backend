import { Module } from '@nestjs/common';
import { RequestForDowngradeStateService } from './request-for-downgrade-state.service';
import { RequestForDowngradeStateResolver } from './request-for-downgrade-state.resolver';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RequestForDowngradeState } from './entities/request-for-downgrade-state.entity';
import { RequestForDowngradeStateProfile } from './mapper/request-for-downgrade-state.profile';

@Module({
  imports: [
    DataSourceConnection,
    TypeOrmModule.forFeature([RequestForDowngradeState]),
  ],
  providers: [
    RequestForDowngradeStateResolver,
    RequestForDowngradeStateService,
    RequestForDowngradeStateProfile,
  ],
})
export class RequestForDowngradeStateModule {}
