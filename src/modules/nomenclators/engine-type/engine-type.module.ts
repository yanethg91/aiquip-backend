import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EngineType } from './engine-type.entity';
import { EngineTypeService } from './engine-type.service';
import { EngineTypeResolver } from './engine-type.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([EngineType])],
  providers: [EngineTypeService, EngineTypeResolver],
  exports: [EngineTypeService],
})
export class EngineTypeModule {}
