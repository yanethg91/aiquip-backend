import { Module } from '@nestjs/common';
import { CurrentSituationService } from './current-situation.service';
import { CurrentSituationResolver } from './current-situation.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';

import { CurrentSituation } from './entities/current-situation.entity';
import { CurrentSituationProfile } from './mapper/current-situation-profile';

@Module({
  imports: [ TypeOrmModule.forFeature([CurrentSituation])],
  providers: [
    CurrentSituationResolver,
    CurrentSituationService,
    CurrentSituationProfile,
  ],
})
export class CurrentSituationModule {}
