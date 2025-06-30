import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RequestsForTransfersDowngradesService } from './requests-for-transfers-downgrades.service';
import { RequestsForTransfersDowngradesResolver } from './requests-for-transfers-downgrades.resolver';
import { RequestsForTransfersDowngrades } from './entities/requests-for-transfers-downgrades.entity';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { RequestsForTransfersDowngradesProfile } from './mapper/requests-for-transfers-downgrades.profile';
import { WorkflowStatusTransition } from '../workflow-status-transition/entities/workflow-status-transition.entity';
import { WorkflowStatus } from '../workflow-status/entities/workflow-status.entity';
import { TechLowType } from '../tech-low-type/entities/tech-low-type.entity';
import { LegalPerson } from '../legal-person/entities/legal-person.entity';
import { Equipment } from '../equipment/entities/equipment.entity';
import { CurrentSituationTemp } from '../current-situation-temp/entities/current-situation-temp.entity';
import { CurrentSituation } from '../current-situation/entities/current-situation.entity';

@Module({
  imports: [
    DataSourceConnection,
    TypeOrmModule.forFeature([
      RequestsForTransfersDowngrades,
      WorkflowStatusTransition,
      WorkflowStatus,
      TechLowType,
      LegalPerson,
      Equipment,
      CurrentSituationTemp,
      CurrentSituation,
    ]),
  ],
  providers: [
    RequestsForTransfersDowngradesService,
    RequestsForTransfersDowngradesResolver,
    RequestsForTransfersDowngradesProfile,
  ],
})
export class RequestsForTransfersDowngradesModule {}
