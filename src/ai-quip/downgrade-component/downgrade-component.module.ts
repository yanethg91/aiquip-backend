import { Module } from '@nestjs/common';
import { DowngradeComponentService } from './downgrade-component.service';
import { DowngradeComponentResolver } from './downgrade-component.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from 'src/config/type-orm/datasource.module';
import { EquipmentType } from '../equipment-type/entities/equipment-type.entity';
import { DowngradeComponentProfile } from './mapper/downgrade-component-profile';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([EquipmentType])],
  providers: [
    DowngradeComponentResolver,
    DowngradeComponentService,
    DowngradeComponentProfile,
  ],
})
export class DowngradeComponentModule {}
