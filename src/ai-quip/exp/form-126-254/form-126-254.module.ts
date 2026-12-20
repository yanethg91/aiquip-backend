import { Module } from '@nestjs/common';
import { Form126_254Service } from './form-126-254.service';
import { Form126_254Resolver } from './form-126-254.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Form126_254 } from './entities/form-126-254.entity';
import { Form126_254Profile } from './mapper/form-126-254-profile';

@Module({
  imports: [TypeOrmModule.forFeature([Form126_254])],
  providers: [Form126_254Resolver, Form126_254Service, Form126_254Profile],
  exports: [Form126_254Service],
})
export class Form126_254Module {}
