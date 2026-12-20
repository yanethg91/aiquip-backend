import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Form126204 } from './form126204.entity';
import { Form126204Service } from './form126204.service';
import { Form126204Resolver } from './form126204.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Form126204])],
  providers: [Form126204Service, Form126204Resolver],
  exports: [Form126204Service],
})
export class Form126204Module {}
