export class RequestsForTransfersDowngradesRules {
  // Unique
  static requestNumberUnique = false;
  static requestDateUnique = false;
  static saleValueUnique = false;
  static replacementUnique = false;
  static capRepairUnique = false;
  static reasonUnique = false;
  static applicantDirectorRolUnique = false;
  static applicantContRolUnique = false;
  static interestedDirectorRolUnique = false;
  static interestedContRolUnique = false;
  // Length

  // Null
  static requestNumberNull = false;
  static issuingLegalPersonNull = true;
  static receivingLegalPersonNull = true;
  static requestDateNull = false;
  static stateNull = false;
  static typeOfTransferNull = false;
  static saleValueNull = true;
  static replacementNull = true;
  static capRepairNull = true;
  static reasonNull = true;
  static applicantDirectorRolNull = true;
  static applicantContRolNull = true;
  static interestedDirectorRolNull = true;
  static interestedContRolNull = true;

  // Description
  static requestNumberDescription = 'Número de solicitud.';
  static issuingLegalPersonDescription = 'Entidad emisora.';
  static receivingLegalPersonDescription = 'Entidad receptora.';
  static requestDateDescription = 'Fecha de solicitud.';
  static stateDescription = 'Estado.';
  static typeOfTranferDescription = 'Tipo de traslado.';
  static saleValueDescription = 'Valor de venta.';
  static replacementDescription = 'Reposición.';
  static capRepairDescription = 'Reparación capazitable.';
  static reasonDescription = 'Razón por la cual se propone la venta.';
  static applicantDirectorRolDescription =
    'Nombre del solicitante con cargo Director.';

  static applicantContRolDescription =
    'Nombre del solicitante con cargo Contador.';

  static interestedDirectorRolDescription =
    'Nombre del interesado con cargo Director.';

  static interestedContRolDescription =
    'Nombre del interesado con cargo Contador.';

  // DefaultValue
}
