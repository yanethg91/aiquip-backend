import { Module } from '@nestjs/common';
import { Form126_241Service } from './form-126-241.service';
import { Form126_241Resolver } from './form-126-241.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Form126_241 } from './entities/form-126-241.entity';
import { Form126_241Profile } from './mapper/form-126-241-profile';

@Module({
  imports: [TypeOrmModule.forFeature([Form126_241])],
  providers: [Form126_241Resolver, Form126_241Service, Form126_241Profile],
  exports: [Form126_241Service],
})
export class Form126_241Module {}
