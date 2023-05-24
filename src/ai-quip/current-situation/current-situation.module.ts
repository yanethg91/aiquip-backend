import { Module } from '@nestjs/common';
import { CurrentSituationService } from './current-situation.service';
import { CurrentSituationResolver } from './current-situation.resolver';

@Module({
  providers: [CurrentSituationResolver, CurrentSituationService],
})
export class CurrentSituationModule {}
