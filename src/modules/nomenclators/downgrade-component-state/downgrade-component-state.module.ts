import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DowngradeComponentState } from './downgrade-component-state.entity';
import { DowngradeComponentStateService } from './downgrade-component-state.service';
import { DowngradeComponentStateResolver } from './downgrade-component-state.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([DowngradeComponentState])],
  providers: [DowngradeComponentStateService, DowngradeComponentStateResolver],
  exports: [DowngradeComponentStateService],
})
export class DowngradeComponentStateModule {}
