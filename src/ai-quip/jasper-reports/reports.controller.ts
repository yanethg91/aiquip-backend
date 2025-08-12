import { Controller, Post, Body, Logger, Res, HttpException, HttpStatus } from '@nestjs/common';
import { Response } from 'express';
import { ReportsService } from './reports.service';
import { GenerateReportDto } from './dto/generate-report.dto';

/**
 * Controlador para manejar las peticiones de generación de reportes de Jasper
 */
@Controller('reports')
export class ReportsController {
  private readonly logger = new Logger(ReportsController.name);

  constructor(private readonly reportsService: ReportsService) {}

  /**
   * Endpoint para generar un reporte usando Jasper Reports
   * 
   * @param generateReportDto - DTO con los datos necesarios para generar el reporte
   * @param res - Objeto Response de Express para manejar la respuesta
   * @returns Archivo PDF o Excel según el tipo especificado
   */
  @Post()
  async generateReport(
    @Body() generateReportDto: GenerateReportDto,
    @Res() res: Response,
  ): Promise<void> {
    const { fileName, data, type = 'pdf' } = generateReportDto;

    this.logger.log(`Solicitud de reporte: ${fileName}, tipo: ${type}`);

    try {
      // Generar el reporte usando el servicio
      const reportData = await this.reportsService.generateReport(fileName, data);

      // Seleccionar el tipo de archivo según el parámetro
      let fileContent: string;
      let contentType: string;
      let fileExtension: string;

      if (type === 'pdf') {
        fileContent = reportData.pdf;
        contentType = 'application/pdf';
        fileExtension = 'pdf';
      } else if (type === 'xls') {
        fileContent = reportData.xls;
        contentType = 'application/vnd.ms-excel';
        fileExtension = 'xls';
      } else {
        throw new HttpException(
          'Tipo de archivo no válido. Use "pdf" o "xls"',
          HttpStatus.BAD_REQUEST,
        );
      }

      // Verificar que el contenido base64 sea válido
      if (!fileContent || typeof fileContent !== 'string') {
        throw new HttpException(
          `Contenido ${type.toUpperCase()} no válido en la respuesta del servicio`,
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      // Convertir base64 a buffer
      let buffer: Buffer;
      try {
        buffer = Buffer.from(fileContent, 'base64');
      } catch (error) {
        this.logger.error(`Error al decodificar base64 para ${type}:`, error);
        throw new HttpException(
          `Error al procesar el contenido ${type.toUpperCase()}`,
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      // Generar nombre de archivo basado en el fileName original
      const baseFileName = fileName.replace(/\.jasper$/, '');
      const outputFileName = `${baseFileName}.${fileExtension}`;

      // Configurar headers de respuesta
      res.set({
        'Content-Type': contentType,
        'Content-Disposition': `attachment; filename="${outputFileName}"`,
        'Content-Length': buffer.length.toString(),
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0',
      });

      this.logger.log(`Enviando archivo ${type.toUpperCase()}: ${outputFileName} (${buffer.length} bytes)`);

      // Enviar el archivo como respuesta
      res.send(buffer);

    } catch (error) {
      this.logger.error(`Error al generar reporte ${fileName}:`, error);

      // Si ya es una HttpException, la manejamos directamente
      if (error instanceof HttpException) {
        const status = error.getStatus();
        const message = error.getResponse();
        res.status(status).json({
          statusCode: status,
          message,
          error: 'Report Generation Error',
          timestamp: new Date().toISOString(),
          path: '/reports',
        });
        return;
      }

      // Para errores no controlados
      res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Error interno del servidor al generar el reporte',
        error: 'Internal Server Error',
        timestamp: new Date().toISOString(),
        path: '/reports',
      });
    }
  }

  /**
   * Endpoint adicional que retorna ambos archivos (PDF y Excel) en formato JSON
   * Útil para integraciones que necesiten ambos formatos
   * 
   * @param generateReportDto - DTO con los datos necesarios para generar el reporte
   * @returns JSON con ambos archivos en base64
   */
  @Post('both')
  async generateBothFormats(@Body() generateReportDto: GenerateReportDto) {
    const { fileName, data } = generateReportDto;

    this.logger.log(`Solicitud de reporte en ambos formatos: ${fileName}`);

    try {
      // Generar el reporte usando el servicio
      const reportData = await this.reportsService.generateReport(fileName, data);

      // Retornar ambos formatos
      return {
        success: true,
        fileName,
        data: {
          pdf: reportData.pdf,
          xls: reportData.xls,
        },
        timestamp: new Date().toISOString(),
      };

    } catch (error) {
      this.logger.error(`Error al generar reporte en ambos formatos ${fileName}:`, error);

      // Re-lanzar la excepción para que sea manejada por el filtro global de excepciones
      if (error instanceof HttpException) {
        throw error;
      }

      throw new HttpException(
        'Error interno del servidor al generar el reporte',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
