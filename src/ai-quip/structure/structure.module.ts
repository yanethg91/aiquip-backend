import { forwardRef, Module } from '@nestjs/common';
import { StructureService } from './structure.service';
import { StructureResolver } from './structure.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Structure } from './entities/structure.entity';
import { LegalPersonModule } from '../legal-person/legal-person.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Structure]),
    forwardRef(() => LegalPersonModule),
  ],
  exports: [StructureService],
  providers: [StructureResolver, StructureService],
})
export class StructureModule {}
