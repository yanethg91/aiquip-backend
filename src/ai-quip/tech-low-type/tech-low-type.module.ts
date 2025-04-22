import { Module } from '@nestjs/common';
import { TechLowTypeService } from './tech-low-type.service';
import { TechLowTypeResolver } from './tech-low-type.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TechLowType } from './entities/tech-low-type.entity';

@Module({
  providers: [TechLowTypeResolver, TechLowTypeService],
  imports: [TypeOrmModule.forFeature([TechLowType])],
})
export class TechLowTypeModule {}
