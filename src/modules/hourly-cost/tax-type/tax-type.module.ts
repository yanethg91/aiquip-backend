import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TaxType } from './tax-type.entity';
import { TaxTypeService } from './tax-type.service';
import { TaxTypeResolver } from './tax-type.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([TaxType])],
  providers: [TaxTypeService, TaxTypeResolver],
  exports: [TaxTypeService],
})
export class TaxTypeModule {}
