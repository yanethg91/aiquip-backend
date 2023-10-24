import { Module } from '@nestjs/common';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UomSystemService } from './uom-system.service';
import { UomSystemResolver } from './uom-system.resolver';
import { UomSystem } from './entities/uom-system.entity';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([UomSystem])],
  providers: [UomSystemResolver, UomSystemService],
})
export class UomSystemModule {}
