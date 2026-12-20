import { Module } from '@nestjs/common';
import { TireBatteryService } from './tire-battery.service';
import { TireBatteryResolver } from './tire-battery.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TireBattery } from './entities/tire-battery.entity';
import { TireBatteryProfile } from './mapper/tire-battery-profile';

@Module({
  imports: [TypeOrmModule.forFeature([TireBattery])],
  providers: [TireBatteryResolver, TireBatteryService, TireBatteryProfile],
  exports: [TireBatteryService],
})
export class TireBatteryModule {}
