import { Module } from '@nestjs/common';
import { CurrentSituationTempService } from './current-situation-temp.service';
import { CurrentSituationTempResolver } from './current-situation-temp.resolver';

@Module({
  providers: [CurrentSituationTempResolver, CurrentSituationTempService],
})
export class CurrentSituationTempModule {}
