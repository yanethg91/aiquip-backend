import { Module } from '@nestjs/common';
import { MunicipalityService } from './municipality.service';
import { MunicipalityResolver } from './municipality.resolver';

@Module({
  providers: [MunicipalityResolver, MunicipalityService],
})
export class MunicipalityModule {}
