import { Module } from '@nestjs/common';
import { LegalPersonTypeService } from './legal-person-type.service';
import { LegalPersonTypeResolver } from './legal-person-type.resolver';

@Module({
  providers: [LegalPersonTypeResolver, LegalPersonTypeService]
})
export class LegalPersonTypeModule {}
