import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GreaseType } from './grease-type.entity';
import { GreaseTypeService } from './grease-type.service';
import { GreaseTypeResolver } from './grease-type.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([GreaseType])],
  providers: [GreaseTypeService, GreaseTypeResolver],
  exports: [GreaseTypeService],
})
export class GreaseTypeModule {}
