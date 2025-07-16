import { Module } from '@nestjs/common';
import { BrandService } from './brand.service';
import { BrandResolver } from './brand.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { Brand } from './entities/brand.entity';
import { BrandProfile } from './mapper/brand-profile';

@Module({
  imports: [DataSourceConnection, TypeOrmModule.forFeature([Brand])],
  providers: [BrandResolver, BrandService, BrandProfile],
})
export class BrandModule {}
