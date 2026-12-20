import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Form126254 } from './form126254.entity';
import { Form126254Service } from './form126254.service';
import { Form126254Resolver } from './form126254.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Form126254])],
  providers: [Form126254Service, Form126254Resolver],
  exports: [Form126254Service],
})
export class Form126254Module {}
