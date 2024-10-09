import { Module } from '@nestjs/common';
import { DowngradeComponentStateService } from './downgrade-component-state.service';
import { DowngradeComponentStateResolver } from './downgrade-component-state.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DowngradeComponentState } from './entities/downgrade-component-state.entity';
import { DowngradeComponentStateProfile } from './mapper/downgrade-component-state-profile';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';

@Module({
  imports: [
    DataSourceConnection,
    TypeOrmModule.forFeature([DowngradeComponentState]),
  ],
  providers: [
    DowngradeComponentStateResolver,
    DowngradeComponentStateService,
    DowngradeComponentStateProfile,
  ],
})
export class DowngradeComponentStateModule {}
