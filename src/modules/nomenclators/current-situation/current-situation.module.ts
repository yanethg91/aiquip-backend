import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CurrentSituation } from './current-situation.entity';
import { CurrentSituationService } from './current-situation.service';
import { CurrentSituationResolver } from './current-situation.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([CurrentSituation])],
  providers: [CurrentSituationService, CurrentSituationResolver],
  exports: [CurrentSituationService],
})
export class CurrentSituationModule {}
