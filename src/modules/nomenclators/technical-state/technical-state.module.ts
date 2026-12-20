import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TechnicalState } from './technical-state.entity';
import { TechnicalStateService } from './technical-state.service';
import { TechnicalStateResolver } from './technical-state.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([TechnicalState])],
  providers: [TechnicalStateService, TechnicalStateResolver],
  exports: [TechnicalStateService],
})
export class TechnicalStateModule {}
