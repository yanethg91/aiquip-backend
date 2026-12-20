import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tariff } from './tariff.entity';
import { TariffService } from './tariff.service';
import { TariffResolver } from './tariff.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Tariff])],
  providers: [TariffService, TariffResolver],
  exports: [TariffService],
})
export class TariffModule {}
