import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MachineryType } from './machinery-type.entity';
import { MachineryTypeService } from './machinery-type.service';
import { MachineryTypeResolver } from './machinery-type.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([MachineryType])],
  providers: [MachineryTypeService, MachineryTypeResolver],
  exports: [MachineryTypeService],
})
export class MachineryTypeModule {}
