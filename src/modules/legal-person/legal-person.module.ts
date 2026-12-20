import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LegalPerson } from './legal-person.entity';
import { LegalPersonService } from './legal-person.service';
import { LegalPersonResolver } from './legal-person.resolver';
import { EquipmentModule } from '../equipment/equipment.module';
import { StructureModule } from '../structure/structure.module';

@Module({
  imports: [TypeOrmModule.forFeature([LegalPerson]), forwardRef(() => EquipmentModule), forwardRef(() => StructureModule)],
  providers: [LegalPersonService, LegalPersonResolver],
  exports: [LegalPersonService],
})
export class LegalPersonModule {}
