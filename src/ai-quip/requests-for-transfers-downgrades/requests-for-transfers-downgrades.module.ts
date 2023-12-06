import { Module } from '@nestjs/common';
import { RequestsForTransfersDowngradesService } from './requests-for-transfers-downgrades.service';
import { RequestsForTransfersDowngradesResolver } from './requests-for-transfers-downgrades.resolver';
import { RequestsForTransfersDowngradesProfile } from './mapper/requests-for-transfers-downgrades.profile';

@Module({
  providers: [
    RequestsForTransfersDowngradesService,
    RequestsForTransfersDowngradesResolver,
    RequestsForTransfersDowngradesProfile,
  ],
})
export class RequestsForTransfersDowngradesModule {}
