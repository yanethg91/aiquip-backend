import { Module } from '@nestjs/common';
import { LegalPersonRegistryService } from './legal-person-registry.service';
import { LegalPersonRegistryResolver } from './legal-person-registry.resolver';

@Module({
  providers: [LegalPersonRegistryResolver, LegalPersonRegistryService]
})
export class LegalPersonRegistryModule {}
