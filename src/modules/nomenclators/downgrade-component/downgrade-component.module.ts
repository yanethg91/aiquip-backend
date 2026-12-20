import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DowngradeComponent } from './downgrade-component.entity';
import { DowngradeComponentService } from './downgrade-component.service';
import { DowngradeComponentResolver } from './downgrade-component.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([DowngradeComponent])],
  providers: [DowngradeComponentService, DowngradeComponentResolver],
  exports: [DowngradeComponentService],
})
export class DowngradeComponentModule {}
