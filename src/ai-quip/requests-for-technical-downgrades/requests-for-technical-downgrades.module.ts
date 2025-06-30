import { Module } from '@nestjs/common';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RequestsForTechnicalDowngrades } from './entities/requests-for-technical-downgrades.entity';
import { RequestsForTechnicalDowngradesService } from './requests-for-technical-downgrades.service';
import { RequestsForTechnicalDowngradesResolver } from './requests-for-technical-downgrades.resolver';
import { RequestsForTechnicalDowngradesProfile } from './mapper/requests-for-technical-downgrades.profile';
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
      RequestsForTechnicalDowngrades,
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
    RequestsForTechnicalDowngradesService,
    RequestsForTechnicalDowngradesResolver,
    RequestsForTechnicalDowngradesProfile,
  ],
})
export class RequestsForTechnicalDowngradesModule {}
