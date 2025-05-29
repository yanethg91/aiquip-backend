export class RequestsForTechnicalDowngradesRules {
  // Unique
  static requestDateUnique = false;
  static approvalDateUnique = false;
  static descriptionUnique = false;
  static techParamsUnique = false;
  static otherBasicParamsUnique = false;
  static attBasicParamsUnique = false;
  static madeByUnique = false;
  static approvedByUnique = false;
  static updatedDateUnique = false;
  static repairsNumberUnique = false;
  static stoppageDateUnique = false;
  static estimatedRepairCostUnique = false;
  static techEvaluationUnique = false;
  static economicEvaluationUnique = false;
  static commissionConclusionsUnique = false;
  static destinationUnique = false;
  static commissionPresidentUnique = false;
  static commissionPresidentDateUnique = false;
  static generalDirectorUnique = false;
  static generalDirectorDateUnique = false;
  static economicDirectorUnique = false;
  static economicDirectorDateUnique = false;
  static equipmentDirectorUnique = false;
  static equipmentDirectorDateUnique = false;
  static reparationEntityDirectorUnique = false;
  static reparationEntityDirectorDateUnique = false;
  // Length

  // Null
  static requestDateNull = false;
  static approvalDateNull = true;
  static descriptionNull = false;
  static techParamsNull = false;
  static otherBasicParamsNull = false;
  static attBasicParamsNull = false;
  static madeByNull = false;
  static approvedByNull = false;
  static updatedDateNull = false;
  static repairsNumberNull = false;
  static stoppageDateNull = true;
  static estimatedRepairCostNull = false;
  static techEvaluationNull = false;
  static economicEvaluationNull = false;
  static commissionConclusionsNull = false;
  static destinationNull = false;
  static commissionPresidentNull = false;
  static commissionPresidentDateNull = false;
  static generalDirectorNull = false;
  static generalDirectorDateNull = false;
  static economicDirectorNull = false;
  static economicDirectorDateNull = false;
  static equipmentDirectorNull = false;
  static equipmentDirectorDateNull = false;
  static reparationEntityDirectorNull = false;
  static reparationEntityDirectorDateNull = false;

  // Description
  static requestDateDescription = 'Fecha de solicitud.';
  static approvalDateDescription = 'Fecha de aprobación.';
  static descriptionDescription = 'Descripción.';
  static techParamsDescription = 'Parámetros técnicos equipo base.';
  static otherBasicParamsDescription = 'Otros parámetros básicos.';
  static attBasicParamsDescription = 'Parámetros básicos-Aditamentos.';
  static madeByDescription = 'Confeccionado por.';
  static approvedByDescription = 'Aprobado por.';
  static updatedDateDescription = 'Fecha de actualización.';
  static repairsNumberDescription =
    'Cantidad de reparaciones generales efectudadas.';

  static stoppageDateDescription = 'Fecha de paralización.';
  static estimatedRepairCostDescription = 'Costo estimado de la reparación.';
  static techEvaluationDescription = 'Evaluación técnica';
  static economicEvaluationDescription = 'Evaluación económica.';
  static commissionConclusionsDescription = 'Conclusiones de la comision.';
  static destinationDescription = 'Destino.';
  static commissionPresidentDescription =
    'Presidente de la comisión empresarial.';

  static commissionPresidentDateDescription =
    'Fecha de aprobación por el Presidente de la comisión empresarial.';

  static generalDirectorDescription = 'Director General de empresa.';
  static generalDirectorDateDescription =
    'Fecha de aprobación por el Director General de empresa.';

  static economicDirectorDescription = 'Director Económico.';
  static economicDirectorDateDescription =
    'Fecha de aprobación por el Director Económico.';

  static equipmentDirectorDescription = 'Director de Equipos.';
  static equipmentDirectorDateDescription =
    'Fecha de aprobación por el Director de Equipos.';

  static reparationEntityDirectorDescription =
    'Director de Entidad Reparadora.';

  static reparationEntityDirectorDateDescription =
    'Fecha de aprobación por el Director de Entidad Reparadora.';

  static equipmentDescription = 'Equipo al que está asociada la baja ténica';
  static stateDesciption = 'Estado de la solicitud de baja.';
  static downgradeTypeDesciption = 'Tipo de baja.';
  // DefaultValue
}
