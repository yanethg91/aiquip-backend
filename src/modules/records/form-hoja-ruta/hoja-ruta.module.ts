import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HojaRuta } from './hoja-ruta.entity';
import { HojaRutaService } from './hoja-ruta.service';
import { HojaRutaResolver } from './hoja-ruta.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([HojaRuta])],
  providers: [HojaRutaService, HojaRutaResolver],
  exports: [HojaRutaService],
})
export class HojaRutaModule {}
