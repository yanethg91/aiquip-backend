import { forwardRef, Module } from '@nestjs/common';
import { PhoneNumberService } from './phone-number.service';
import { PhoneNumberResolver } from './phone-number.resolver';
import { LegalPersonModule } from '../legal-person/legal-person.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PhoneNumber } from './entities/phone-number.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([PhoneNumber]),
    forwardRef(() => LegalPersonModule),
  ],
  providers: [PhoneNumberResolver, PhoneNumberService],
  exports: [PhoneNumberService],
})
export class PhoneNumberModule {}
