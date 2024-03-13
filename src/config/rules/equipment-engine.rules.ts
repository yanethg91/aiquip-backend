export class EquipmentEngineRules {
  // Unique
  static serialNumberUnique = false;
  static brandModelUnique = false;
  static powerUnique = false;
  static engineTypeUnique = false;
  static uomUnique = false;

  // Null
  static serialNumberNull = false;
  static brandModelNull = false;
  static powerNull = false;
  static engineTypeNull = false;
  static uomNull = false;

  // Digit Control
  static serialNumberDigits = 10;
  static brandModelDigits = 10;
  static powerDigits = 10;

  // Base Description
  static model = 'Equipment Engine';

  // Description
  static serialNumberDescription = `${EquipmentEngineRules.model} serial number`;
  static brandModelDescription = `${EquipmentEngineRules.model} voltaje`;
  static powerDescription = `${EquipmentEngineRules.model} cantidad`;
  static engineTypeDescription = `${EquipmentEngineRules.model} engine type`;
  static uomDescription = `${EquipmentEngineRules.model} unit of measurement`;
}
