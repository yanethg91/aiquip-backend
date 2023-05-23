import { Module } from '@nestjs/common';
import { PersonPositionService } from './person-position.service';
import { PersonPositionResolver } from './person-position.resolver';

@Module({
  providers: [PersonPositionResolver, PersonPositionService],
})
export class PersonPositionModule {}
