import { Module } from '@nestjs/common';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StringToNumberValidator } from '../../config/custom-class-validators/string-to-number.validator';
import { NotNumberStringValidator } from '../../config/custom-class-validators/not-number-string.validator';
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
