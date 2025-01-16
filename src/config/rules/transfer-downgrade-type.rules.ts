export class TransferDowngradeTypeRules {
  // Unique
  static nameUnique = true;

  // Length
  static nameLength = 100;

  // Null

  static nameNull = false;

  // Description
  static nameDescription: 'Nombre del tipo de baja de traslado';

  // DefaultValue

  //Relations
  static transferRequestRelation: 'Bajas por traslado';
}
