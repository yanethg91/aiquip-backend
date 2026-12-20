import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Form126241 } from './form126241.entity';
import { Form126241Service } from './form126241.service';
import { Form126241Resolver } from './form126241.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Form126241])],
  providers: [Form126241Service, Form126241Resolver],
  exports: [Form126241Service],
})
export class Form126241Module {}
