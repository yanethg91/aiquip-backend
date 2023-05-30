import { Module } from '@nestjs/common';
import { EquipmentGroupService } from './equipment-group.service';
import { EquipmentGroupResolver } from './equipment-group.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from 'src/config/type-orm/datasource.module';
import { EquipmentGroup } from './entities/equipment-group.entity';
// import { EquipmentGroupProfile } from './mapper/equipment-group-profile';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([EquipmentGroup])],
  providers: [
    EquipmentGroupResolver,
    EquipmentGroupService,
    // EquipmentGroupProfile,
  ],
})
export class EquipmentGroupModule {}
