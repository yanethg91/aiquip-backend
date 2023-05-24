import { Module } from '@nestjs/common';
import { TechnicalStateService } from './technical-state.service';
import { TechnicalStateResolver } from './technical-state.resolver';

@Module({
  providers: [TechnicalStateResolver, TechnicalStateService]
})
export class TechnicalStateModule {}
