import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ReportInput } from './dto/report-input.dto';
import { ReportOutput } from './dto/report-output.dto';
import axios from 'axios';

@Injectable()
export class ReportsService {
  // eslint-disable-next-line @typescript-eslint/naming-convention
  private readonly jasperUrl: string;

  constructor() {
    this.jasperUrl = 'https://reports.aicros.cu/api/v1/report';
  }

  async generateReport(input: ReportInput): Promise<ReportOutput> {
    try {
      // Parsear el data si viene como string JSON
      let parsedData = {};
      if (input.data) {
        try {
          parsedData = eval('(' + JSON.stringify(JSON.parse(input.data)) + ')');
        } catch (parseError) {
          // Si no es un JSON válido, usar como string simple
          parsedData = { data: input.data };
        }
      }

      const response = await axios.post(
        this.jasperUrl,
        {
          fileName: input.fileName,
          data: parsedData,
        },
        {
          headers: {
            // eslint-disable-next-line @typescript-eslint/naming-convention
            'Content-Type': 'application/json',
            // eslint-disable-next-line @typescript-eslint/naming-convention
            Accept: 'application/json',
          },
          timeout: 30000, // 30 segundos timeout
        },
      );

      // Asumiendo que el microservicio devuelve los archivos en base64
      return {
        pdf: response.data.pdf,
        xls: response.data.xls,
      };
    } catch (error) {
      if (error.response) {
        // El servidor respondió con un código de error
        throw new HttpException(
          `Error del servidor de reportes: ${
            // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
            error.response.data?.message || error.response.statusText
          }`,
          // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
          error.response.status,
        );
      } else if (error.request) {
        // La petición fue hecha pero no hubo respuesta
        throw new HttpException(
          'No se pudo conectar con el servidor de reportes',
          HttpStatus.SERVICE_UNAVAILABLE,
        );
      } else {
        // Algo más pasó
        throw new HttpException(
          // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
          `Error al generar el reporte: ${error.message}`,
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
      }
    }
  }
}
