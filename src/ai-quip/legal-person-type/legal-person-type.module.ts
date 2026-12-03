import { Module } from '@nestjs/common';
import { LegalPersonTypeService } from './legal-person-type.service';
import { LegalPersonTypeResolver } from './legal-person-type.resolver';

import { TypeOrmModule } from '@nestjs/typeorm';
import { LegalPersonType } from './entities/legal-person-type.entity';

@Module({
  imports: [ TypeOrmModule.forFeature([LegalPersonType])],
  providers: [LegalPersonTypeResolver, LegalPersonTypeService],
})
export class LegalPersonTypeModule {}
