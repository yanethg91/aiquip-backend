import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OilType } from './oil-type.entity';
import { OilTypeService } from './oil-type.service';
import { OilTypeResolver } from './oil-type.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([OilType])],
  providers: [OilTypeService, OilTypeResolver],
  exports: [OilTypeService],
})
export class OilTypeModule {}
