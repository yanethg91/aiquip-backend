import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DigitalExpediente } from './entities/digital-expediente.entity';
import { DigitalExpedienteService } from './digital-expediente.service';
import { DigitalExpedienteResolver } from './digital-expediente.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([DigitalExpediente])],
  providers: [DigitalExpedienteService, DigitalExpedienteResolver],
  exports: [DigitalExpedienteService],
})
export class DigitalExpedienteModule {}
