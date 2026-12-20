import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TireBattery } from './tire-battery.entity';
import { TireBatteryService } from './tire-battery.service';
import { TireBatteryResolver } from './tire-battery.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([TireBattery])],
  providers: [TireBatteryService, TireBatteryResolver],
  exports: [TireBatteryService],
})
export class TireBatteryModule {}
