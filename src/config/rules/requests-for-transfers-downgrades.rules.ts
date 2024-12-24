export class RequestsForTransfersDowngradesRules {
  // Unique
  static requestNumberUnique = true;
  static inventaryNumberUnique = false;
  static issuingLegalPersonUnique = false;
  static receivingLegalPersonUnique = false;
  static requestDateUnique = false;
  static stateUnique = false;
  static typeOfTransferUnique = false;
  // Length

  // Null
  static requestNumberNull = false;
  static inventaryNumberNull = false;
  static issuingLegalPersonNull = false;
  static receivingLegalPersonNull = false;
  static requestDateNull = false;
  static stateNull = false;
  static typeOfTransferNull = false;

  // Description
  static requestNumberDescription = 'Número de solicitud.';
  static inventaryNumberDescription = 'Número de inventario.';
  static issuingLegalPersonDescription = 'Entidad emisora.';
  static receivingLegalPersonDescription = 'Entidad receptora.';
  static requestDateDescription = 'Fecha de solicitud.';
  static stateDescription = 'Estado.';
  static typeOfTranferDescription = 'Tipo de traslado.';
  // DefaultValue
}
