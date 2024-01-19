import { Module } from '@nestjs/common';
import { DataSourceConnection } from 'src/config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RequestsForTransfersDowngradesService } from './requests-for-transfers-downgrades.service';
import { RequestsForTransfersDowngradesResolver } from './requests-for-transfers-downgrades.resolver';
import { RequestsForTransfersDowngradesProfile } from './mapper/requests-for-transfers-downgrades.profile';
import { RequestsForTransfersDowngrades } from './entities/requests-for-transfers-downgrades.entity';

@Module({
  imports: [
    DataSourceConnection,
    TypeOrmModule.forFeature([RequestsForTransfersDowngrades]),
  ],
  providers: [
    RequestsForTransfersDowngradesService,
    RequestsForTransfersDowngradesResolver,
    RequestsForTransfersDowngradesProfile,
  ],
})
export class RequestsForTransfersDowngradesModule {}
