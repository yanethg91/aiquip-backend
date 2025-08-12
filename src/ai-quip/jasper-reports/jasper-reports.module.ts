import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';
import { ReportsService } from './reports.service';
import { ReportsController } from './reports.controller';

/**
 * Módulo para la integración con el microservicio de Jasper Reports
 * 
 * Este módulo proporciona funcionalidades para generar reportes PDF y Excel
 * utilizando plantillas Jasper (.jasper) almacenadas en un bucket de Minio.
 */
@Module({
  imports: [
    // HttpModule para realizar peticiones HTTP al microservicio de Jasper
    HttpModule.register({
      timeout: 30000, // Timeout por defecto: 30 segundos
      maxRedirects: 3, // Máximo 3 redirecciones
    }),
    // ConfigModule para acceder a las variables de entorno
    ConfigModule,
  ],
  controllers: [ReportsController],
  providers: [ReportsService],
  exports: [ReportsService], // Exportar el servicio para uso en otros módulos
})
export class JasperReportsModule {}
