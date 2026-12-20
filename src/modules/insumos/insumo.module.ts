import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Insumo, InsumoPrice } from './insumo.entity';
import { InsumoService } from './insumo.service';
import { InsumoResolver } from './insumo.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Insumo, InsumoPrice])],
  providers: [InsumoService, InsumoResolver],
  exports: [InsumoService],
})
export class InsumoModule {}
