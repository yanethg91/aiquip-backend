import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Structure } from './structure.entity';
import { StructureService } from './structure.service';
import { StructureResolver } from './structure.resolver';
import { LegalPersonModule } from '../legal-person/legal-person.module';

@Module({
  imports: [TypeOrmModule.forFeature([Structure]), forwardRef(() => LegalPersonModule)],
  providers: [StructureService, StructureResolver],
  exports: [StructureService],
})
export class StructureModule {}
