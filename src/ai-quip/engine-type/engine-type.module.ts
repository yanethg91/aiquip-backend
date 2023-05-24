import { Module } from '@nestjs/common';
import { EngineTypeService } from './engine-type.service';
import { EngineTypeResolver } from './engine-type.resolver';

@Module({
  providers: [EngineTypeResolver, EngineTypeService],
})
export class EngineTypeModule {}
