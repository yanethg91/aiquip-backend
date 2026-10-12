import { Module } from '@nestjs/common';
import { InsumoResolver } from './insumo.resolver';
import { InsumoService } from './insumo.service';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Insumo } from './entities/insumo.entity';
import { InsumoPrice } from './entities/insumo-price.entity';
import { InsumoProfile } from './mapper/insumo-profile';

@Module({
  imports: [
    DataSourceConnection,
    TypeOrmModule.forFeature([Insumo, InsumoPrice]),
  ],
  providers: [InsumoResolver, InsumoService, InsumoProfile],
})
export class InsumoModule {}
