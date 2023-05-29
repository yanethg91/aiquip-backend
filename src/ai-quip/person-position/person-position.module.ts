import { Module } from '@nestjs/common';
import { PersonPositionService } from './person-position.service';
import { PersonPositionResolver } from './person-position.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from 'src/config/type-orm/datasource.module';
import { PersonPosition } from './entities/person-position.entity';
import { PersonPositionProfile } from './mapper/person-position-profile';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([PersonPosition])],
  providers: [
    PersonPositionResolver,
    PersonPositionService,
    PersonPositionProfile,
  ],
})
export class PersonPositionModule {}
