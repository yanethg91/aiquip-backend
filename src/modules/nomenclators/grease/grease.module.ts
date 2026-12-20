import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Grease } from './grease.entity';
import { GreaseService } from './grease.service';
import { GreaseResolver } from './grease.resolver';
import { GreaseTypeModule } from '../../nomenclators/grease-type/grease-type.module';

@Module({
  imports: [TypeOrmModule.forFeature([Grease]), GreaseTypeModule],
  providers: [GreaseService, GreaseResolver, GreaseTypeModule],
  exports: [GreaseService],
})
export class GreaseModule {}
