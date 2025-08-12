import { IsString, IsObject, IsNotEmpty, IsOptional, IsIn } from 'class-validator';

/**
 * DTO para generar un reporte de Jasper
 */
export class GenerateReportDto {
  @IsString()
  @IsNotEmpty()
  fileName: string;

  @IsObject()
  @IsNotEmpty()
  data: Record<string, any>;

  @IsOptional()
  @IsIn(['pdf', 'xls'])
  type?: 'pdf' | 'xls';
}
