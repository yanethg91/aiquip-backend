import { Module } from '@nestjs/common';
import { Form126_204Service } from './form-126-204.service';
import { Form126_204Resolver } from './form-126-204.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Form126_204 } from './entities/form-126-204.entity';
import { Form126_204Profile } from './mapper/form-126-204-profile';

@Module({
  imports: [TypeOrmModule.forFeature([Form126_204])],
  providers: [Form126_204Resolver, Form126_204Service, Form126_204Profile],
  exports: [Form126_204Service],
})
export class Form126_204Module {}
