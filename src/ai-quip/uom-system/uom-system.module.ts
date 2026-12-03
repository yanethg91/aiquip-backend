import { Module } from '@nestjs/common';

import { TypeOrmModule } from '@nestjs/typeorm';
import { UomSystemService } from './uom-system.service';
import { UomSystemResolver } from './uom-system.resolver';
import { UomSystem } from './entities/uom-system.entity';

@Module({
  imports: [ TypeOrmModule.forFeature([UomSystem])],
  providers: [UomSystemResolver, UomSystemService],
})
export class UomSystemModule {}
