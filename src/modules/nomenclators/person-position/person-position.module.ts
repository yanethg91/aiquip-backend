import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PersonPosition } from './person-position.entity';
import { PersonPositionService } from './person-position.service';
import { PersonPositionResolver } from './person-position.resolver';
import { LegalPersonModule } from '../../legal-person/legal-person.module';

@Module({
  imports: [TypeOrmModule.forFeature([PersonPosition]), LegalPersonModule],
  providers: [PersonPositionService, PersonPositionResolver],
  exports: [PersonPositionService],
})
export class PersonPositionModule {}
