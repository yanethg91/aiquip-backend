import { Injectable, Logger, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom, timeout, catchError } from 'rxjs';
import { JasperRequest } from './interfaces/jasper-request.interface';
import { JasperResponse } from './interfaces/jasper-response.interface';

/**
 * Servicio para interactuar con el microservicio de Jasper Reports
 * 
 * El microservicio se encuentra en https://reports.aicros.cu/ y obtiene las plantillas
 * desde el bucket de Minio en https://minio.aicros.cu/browser/reports/JasperReports%2F
 */
@Injectable()
export class ReportsService {
  private readonly logger = new Logger(ReportsService.name);
  private readonly jasperUrl: string;
  private readonly requestTimeout: number;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    // Obtener la URL del microservicio Jasper desde variables de entorno
    this.jasperUrl = this.configService.get<string>('JASPER_REPORTS_URL', 
      'https://reports.aicros.cu/');
    
    // Timeout por defecto: 30 segundos
    this.requestTimeout = this.configService.get<number>('JASPER_TIMEOUT', 30000);
  }

  /**
   * Genera un reporte usando el microservicio de Jasper Reports
   * 
   * El microservicio (https://reports.aicros.cu/) obtiene la plantilla desde Minio
   * (https://minio.aicros.cu/browser/reports/JasperReports%2F) usando el fileName,
   * la procesa con los datos proporcionados y retorna archivos PDF y Excel en base64.
   * 
   * @param fileName - Nombre del archivo .jasper con ruta relativa dentro del bucket de Minio
   * @param data - Datos que se insertarán en la plantilla del reporte
   * @returns Promesa que resuelve con los archivos PDF y Excel en base64
   * 
   * @throws HttpException si hay error en la comunicación con el microservicio
   */
  async generateReport(fileName: string, data: Record<string, any>): Promise<JasperResponse> {
    this.logger.log(`Generando reporte: ${fileName}`);
    
    try {
      // Preparar el payload para el microservicio de Jasper
      const jasperRequest: JasperRequest = {
        fileName,
        data,
      };

      this.logger.debug(`Enviando petición a Jasper Reports: ${this.jasperUrl}`, jasperRequest);

      // Realizar la petición POST al microservicio de Jasper Reports
      const response$ = this.httpService.post<JasperResponse>(
        this.jasperUrl,
        jasperRequest,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      ).pipe(
        // Aplicar timeout para evitar peticiones colgadas
        timeout(this.requestTimeout),
        // Manejar errores de forma reactiva
        catchError((error) => {
          this.logger.error(`Error al comunicarse con Jasper Reports: ${error.message}`, error.stack);
          
          // Determinar el tipo de error y lanzar excepción apropiada
          if (error.code === 'ETIMEDOUT' || error.name === 'TimeoutError') {
            throw new HttpException(
              'Timeout al generar el reporte. El microservicio de Jasper Reports no respondió a tiempo.',
              HttpStatus.REQUEST_TIMEOUT,
            );
          }
          
          if (error.response) {
            // Error de respuesta HTTP del microservicio
            const status = error.response.status || HttpStatus.INTERNAL_SERVER_ERROR;
            const message = error.response.data?.message || 'Error al generar el reporte';
            throw new HttpException(message, status);
          }
          
          // Error de conexión o red
          throw new HttpException(
            'No se pudo conectar con el microservicio de Jasper Reports',
            HttpStatus.SERVICE_UNAVAILABLE,
          );
        })
      );

      // Convertir Observable a Promise y obtener la respuesta
      const response = await firstValueFrom(response$);
      
      this.logger.log(`Reporte generado exitosamente: ${fileName}`);
      
      // Validar que la respuesta contenga los campos esperados
      if (!response.data || typeof response.data.pdf !== 'string' || typeof response.data.xls !== 'string') {
        this.logger.error('Respuesta del microservicio de Jasper Reports no tiene el formato esperado', response.data);
        throw new HttpException(
          'Respuesta inválida del microservicio de reportes',
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }

      return response.data;

    } catch (error) {
      // Si ya es una HttpException, la re-lanzamos
      if (error instanceof HttpException) {
        throw error;
      }

      // Para cualquier otro error no controlado
      this.logger.error(`Error inesperado al generar reporte: ${error.message}`, error.stack);
      throw new HttpException(
        'Error interno al generar el reporte',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  /**
   * Valida que el fileName tenga el formato correcto
   * 
   * @param fileName - Nombre del archivo a validar
   * @returns true si es válido, false en caso contrario
   */
  private validateFileName(fileName: string): boolean {
    // Verificar que termine en .jasper y no contenga caracteres peligrosos
    return fileName.endsWith('.jasper') && 
           /^[a-zA-Z0-9/_.-]+\.jasper$/.test(fileName) &&
           !fileName.includes('..');
  }

  /**
   * Sanitiza el fileName para prevenir ataques de path traversal
   * 
   * @param fileName - Nombre del archivo a sanitizar
   * @returns fileName sanitizado
   * @throws HttpException si el fileName no es válido
   */
  private sanitizeFileName(fileName: string): string {
    if (!this.validateFileName(fileName)) {
      throw new HttpException(
        'Nombre de archivo inválido. Debe terminar en .jasper y solo contener caracteres alfanuméricos, guiones, puntos y barras.',
        HttpStatus.BAD_REQUEST,
      );
    }
    return fileName;
  }
}
