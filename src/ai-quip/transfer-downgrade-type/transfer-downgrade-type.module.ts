import { Module } from '@nestjs/common';
import { TransferDowngradeTypeService } from './transfer-downgrade-type.service';
import { TransferDowngradeTypeResolver } from './transfer-downgrade-type.resolver';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TransferDowngradeType } from './entities/transfer-downgrade-type.entity';
import { TransferDowngradeTypeProfile } from './mapper/transfer-downgrade-type.profile';

@Module({
  imports: [
    DataSourceConnection,
    TypeOrmModule.forFeature([TransferDowngradeType]),
  ],
  providers: [
    TransferDowngradeTypeResolver,
    TransferDowngradeTypeService,
    TransferDowngradeTypeProfile,
  ],
})
export class TransferDowngradeTypeModule {}
