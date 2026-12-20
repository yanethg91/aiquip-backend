import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Uom, UomSystem } from './uom.entity';
import { UomService } from './uom.service';
import { UomResolver } from './uom.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Uom, UomSystem])],
  providers: [UomService, UomResolver],
  exports: [UomService],
})
export class UomModule {}
