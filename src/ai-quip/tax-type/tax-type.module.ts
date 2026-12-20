import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TaxType } from './entities/tax-type.entity';
import { TaxTypeService } from './tax-type.service';
import { TaxTypeResolver } from './tax-type.resolver';
import { TaxTypeProfile } from './mapper/tax-type-profile';

@Module({
  imports: [TypeOrmModule.forFeature([TaxType])],
  providers: [TaxTypeService, TaxTypeResolver, TaxTypeProfile],
  exports: [TaxTypeService],
})
export class TaxTypeModule {}
