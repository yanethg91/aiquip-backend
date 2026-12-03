import { Module } from '@nestjs/common';
import { UomTypeService } from './uom-type.service';
import { UomTypeResolver } from './uom-type.resolver';

import { TypeOrmModule } from '@nestjs/typeorm';
import { UomType } from './entities/uom-type.entity';

@Module({
  imports: [ TypeOrmModule.forFeature([UomType])],
  providers: [UomTypeResolver, UomTypeService],
})
export class UomTypeModule {}
