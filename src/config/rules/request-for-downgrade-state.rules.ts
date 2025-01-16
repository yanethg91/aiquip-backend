export class RequestForDowngradeStateRules {
  // Unique
  static nameUnique = true;

  // Length
  static nameLength = 100;

  // Null

  static nameNull = false;

  // Description
  static nameDescription: 'Nombre del estado de solicitud de baja';

  // DefaultValue

  //Relations
  static techRequestRelation: 'Bajas ténicas';
  static transferRequestRelation: 'Bajas por traslado';
}
