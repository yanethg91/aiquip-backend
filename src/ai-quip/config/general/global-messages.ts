export const MESSAGES = {
  // CONSTANTES
  /**
   * Constante @enum CERO contiene el error permitido para evaluar el 0 flotante de
   * la aplicación. CERO = 0.0001
   */
  // eslint-disable-next-line @typescript-eslint/naming-convention
  CERO: 0.0001,
  // eslint-disable-next-line @typescript-eslint/naming-convention
  DECIMAL_PRESICION: 4,

  // ERROR MESSAGES
  // eslint-disable-next-line @typescript-eslint/naming-convention
  ERROR_DELETE: `No se ha borrado el`,
  // eslint-disable-next-line @typescript-eslint/naming-convention
  ERROR_DELETE_ONE_INUSE:
    'No se puede eliminar el elemento seleccionado porque está relacionado con otro elemento del sistema.',
  // eslint-disable-next-line @typescript-eslint/naming-convention
  ERROR_DELETE_MANY_INUSE:
    'No se pueden eliminar los elementos seleccionados porque están relacionados con otro elemento del sistema.',
};
