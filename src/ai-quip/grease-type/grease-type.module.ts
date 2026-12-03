import { Module } from '@nestjs/common';
import { GreaseTypeResolver } from './grease-type.resolver';
import { GreaseTypeService } from './grease-type.service';

import { TypeOrmModule } from '@nestjs/typeorm';
import { GreaseType } from './entities/grease-type.entity';
import { GreaseTypeProfile } from './mapper/grease-type-profile';

@Module({
  imports: [ TypeOrmModule.forFeature([GreaseType])],
  providers: [GreaseTypeResolver, GreaseTypeService, GreaseTypeProfile],
})
export class GreaseTypeModule {}
