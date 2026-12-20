import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Oil } from './oil.entity';
import { OilService } from './oil.service';
import { OilResolver } from './oil.resolver';
import { OilTypeModule } from '../../nomenclators/oil-type/oil-type.module';

@Module({
  imports: [TypeOrmModule.forFeature([Oil]), OilTypeModule],
  providers: [OilService, OilResolver, OilTypeModule],
  exports: [OilService],
})
export class OilModule {}
