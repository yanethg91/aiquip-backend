/**
 * Interfaz para la petición al microservicio de Jasper Reports
 */
export interface JasperRequest {
  /** Nombre del archivo .jasper con ruta relativa dentro del bucket */
  fileName: string;
  /** Datos que se insertarán en la plantilla del reporte */
  data: Record<string, any>;
}
