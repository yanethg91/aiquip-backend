import { Module } from '@nestjs/common';
import { LegalPersonService } from './legal-person.service';
import { LegalPersonResolver } from './legal-person.resolver';

@Module({
  providers: [LegalPersonResolver, LegalPersonService]
})
export class LegalPersonModule {}
