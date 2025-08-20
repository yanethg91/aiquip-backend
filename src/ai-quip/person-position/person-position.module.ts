import { Module } from '@nestjs/common';
import { PersonPositionService } from './person-position.service';
import { PersonPositionResolver } from './person-position.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PersonPosition } from './entities/person-position.entity';
import { PersonPositionProfile } from './mapper/person-position-profile';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { LegalPerson } from '../legal-person/entities/legal-person.entity';

@Module({
  imports: [
    DataSourceConnection,
    TypeOrmModule.forFeature([PersonPosition, LegalPerson]),
  ],
  providers: [
    PersonPositionResolver,
    PersonPositionService,
    PersonPositionProfile,
  ],
})
export class PersonPositionModule {}
