import { forwardRef, Module } from '@nestjs/common';
import { LegalPersonService } from './legal-person.service';
import { LegalPersonResolver } from './legal-person.resolver';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LegalPerson } from './entities/legal-person.entity';
import { LegalPersonRegistryModule } from '../legal-person-registry/legal-person-registry.module';
import { LegalPersonTypeModule } from '../legal-person-type/legal-person-type.module';
import { StructureModule } from '../structure/structure.module';
import { EmailModule } from '../email/email.module';
import { PhoneNumberModule } from '../phone-number/phone-number.module';
import { Structure } from '../structure/entities/structure.entity';

@Module({
  imports: [
    DataSourceConnection,
    TypeOrmModule.forFeature([LegalPerson, Structure]),
    forwardRef(() => LegalPersonRegistryModule),
    forwardRef(() => LegalPersonTypeModule),
    forwardRef(() => LegalPersonModule),
    forwardRef(() => StructureModule),
    forwardRef(() => EmailModule),
    forwardRef(() => PhoneNumberModule),
  ],
  providers: [LegalPersonResolver, LegalPersonService],
  exports: [LegalPersonService],
})
export class LegalPersonModule {}
