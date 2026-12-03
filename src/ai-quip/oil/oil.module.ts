import { Module } from '@nestjs/common';
import { OilResolver } from './oil.resolver';
import { OilService } from './oil.service';

import { TypeOrmModule } from '@nestjs/typeorm';
import { Oil, OilApplicationType } from './entities/oil.entity';
import { OilProfile } from './mapper/oil-profile';
import { registerEnumType } from '@nestjs/graphql';

registerEnumType(OilApplicationType, {
  name: 'OilApplicationType',
});

@Module({
  imports: [ TypeOrmModule.forFeature([Oil])],
  providers: [OilResolver, OilService, OilProfile],
})
export class OilModule {}
