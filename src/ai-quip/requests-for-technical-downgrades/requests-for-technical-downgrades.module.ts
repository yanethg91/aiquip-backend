import { Module } from '@nestjs/common';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RequestsForTechnicalDowngrades } from './entities/requests-for-technical-downgrades.entity';
import { RequestsForTechnicalDowngradesService } from './requests-for-technical-downgrades.service';
import { RequestsForTechnicalDowngradesResolver } from './requests-for-technical-downgrades.resolver';
import { RequestsForTechnicalDowngradesProfile } from './mapper/requests-for-technical-downgrades.profile';

@Module({
  imports: [
    DataSourceConnection,
    TypeOrmModule.forFeature([RequestsForTechnicalDowngrades]),
  ],
  providers: [
    RequestsForTechnicalDowngradesService,
    RequestsForTechnicalDowngradesResolver,
    RequestsForTechnicalDowngradesProfile,
  ],
})
export class RequestsForTechnicalDowngradesModule {}
