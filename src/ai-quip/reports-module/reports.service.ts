import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { ReportInput } from './dto/report-input.dto';
import { ReportOutput } from './dto/report-output.dto';
import { GraphQLClient, gql } from 'graphql-request';

@Injectable()
export class ReportsService {
  private readonly jasperUrl: string;

  constructor() {
    this.jasperUrl = 'https://reports.aicros.cu/graphql';
  }

  async generateReport(input: ReportInput): Promise<ReportOutput> {
    try {
      const client = new GraphQLClient(this.jasperUrl, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      });

      const mutation = gql`
        mutation GenerateReport($input: ReportInput!) {
          generateReport(input: $input) {
            pdf
            xls
          }
        }
      `;

      const variables = {
        input: {
          fileName: input.fileName,
          data: input.data || {},
        },
      };

      const result = await client.request(mutation, variables);
      return {
        pdf: result.generateReport.pdf,
        xls: result.generateReport.xls,
      };
    } catch (error) {
      throw new HttpException(
        `Error al generar el reporte: ${error.message}`,
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
