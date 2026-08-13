import { Module } from '@nestjs/common';
import { OilResolver } from './oil.resolver';
import { OilService } from './oil.service';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Oil, OilApplicationType } from './entities/oil.entity';
import { OilProfile } from './mapper/oil-profile';
import { registerEnumType } from '@nestjs/graphql';

registerEnumType(OilApplicationType, {
  name: 'OilApplicationType',
});

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([Oil])],
  providers: [OilResolver, OilService, OilProfile],
})
export class OilModule {}
