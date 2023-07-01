import { Module } from '@nestjs/common';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  NotNumberStringValidator,
  StringToNumberValidator,
} from '@ai-package/nest-common';
import { MachinaryType } from './entities/machinary-type.entity';
import { MachinaryTypeResolver } from './machinary-type.resolver';
import { MachinaryTypeProfile } from './mapper/machinary-type-profile';
import { MachinaryTypeService } from './machinary-type.service';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([MachinaryType])],
  providers: [
    MachinaryTypeResolver,
    MachinaryTypeService,
    MachinaryTypeProfile,
    StringToNumberValidator,
    NotNumberStringValidator,
  ],
})
export class MachinaryTypeModule {}
