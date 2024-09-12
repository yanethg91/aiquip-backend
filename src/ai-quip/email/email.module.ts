import { forwardRef, Module } from '@nestjs/common';
import { EmailService } from './email.service';
import { EmailResolver } from './email.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Email } from './entities/email.entity';
import { LegalPersonModule } from '../legal-person/legal-person.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Email]),
    forwardRef(() => LegalPersonModule),
  ],
  providers: [EmailResolver, EmailService],
  exports: [EmailService],
})
export class EmailModule {}
