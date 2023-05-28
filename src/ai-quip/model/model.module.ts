import { Module } from '@nestjs/common';
import { ModelService } from './model.service';
import { ModelResolver } from './model.resolver';

@Module({
  providers: [ModelResolver, ModelService]
})
export class ModelModule {}
