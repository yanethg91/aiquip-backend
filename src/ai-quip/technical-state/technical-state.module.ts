import { Module } from '@nestjs/common';
import { TechnicalStateService } from './technical-state.service';
import { TechnicalStateResolver } from './technical-state.resolver';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TechnicalState } from './entities/technical-state.entity';
import { TechnicalStateProfile } from './mapper/technical-state-profile';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([TechnicalState])],
  providers: [
    TechnicalStateResolver,
    TechnicalStateService,
    TechnicalStateProfile,
  ],
})
export class TechnicalStateModule {}
