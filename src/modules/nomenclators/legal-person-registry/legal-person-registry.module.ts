import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LegalPersonRegistry } from './legal-person-registry.entity';
import { LegalPersonRegistryService } from './legal-person-registry.service';
import { LegalPersonRegistryResolver } from './legal-person-registry.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([LegalPersonRegistry])],
  providers: [LegalPersonRegistryService, LegalPersonRegistryResolver],
  exports: [LegalPersonRegistryService],
})
export class LegalPersonRegistryModule {}
