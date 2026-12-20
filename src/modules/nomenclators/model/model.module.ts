import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Model } from './model.entity';
import { ModelService } from './model.service';
import { ModelResolver } from './model.resolver';
import { BrandModule } from '../../nomenclators/brand/brand.module';

@Module({
  imports: [TypeOrmModule.forFeature([Model]), BrandModule],
  providers: [ModelService, ModelResolver, BrandModule],
  exports: [ModelService],
})
export class ModelModule {}
