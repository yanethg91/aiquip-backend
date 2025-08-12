/**
 * Interfaz para la respuesta del microservicio de Jasper Reports
 */
export interface JasperResponse {
  /** Archivo PDF codificado en base64 */
  pdf: string;
  /** Archivo Excel (.xls) codificado en base64 */
  xls: string;
}
