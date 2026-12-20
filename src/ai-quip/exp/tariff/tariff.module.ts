import { Module } from '@nestjs/common';
import { TariffService } from './tariff.service';
import { TariffResolver } from './tariff.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tariff } from './entities/tariff.entity';
import { TariffProfile } from './mapper/tariff-profile';

@Module({
  imports: [TypeOrmModule.forFeature([Tariff])],
  providers: [TariffResolver, TariffService, TariffProfile],
  exports: [TariffService],
})
export class TariffModule {}
