import { Module } from '@nestjs/common';
import { InsumoResolver } from './insumo.resolver';
import { InsumoService } from './insumo.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Insumo } from './entities/insumo.entity';
import { InsumoPrice } from './entities/insumo-price.entity';
import { InsumoProfile } from './mapper/insumo-profile';

@Module({
  imports: [
    
    TypeOrmModule.forFeature([Insumo, InsumoPrice]),
  ],
  providers: [InsumoResolver, InsumoService, InsumoProfile],
})
export class InsumoModule {}
