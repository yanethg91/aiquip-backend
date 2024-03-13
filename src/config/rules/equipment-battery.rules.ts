export class EquipmentBatteryRules {
  // Unique
  static amperageUnique = false;
  static voltageUnique = false;
  static amountUnique = false;

  // Null
  static amperageNull = false;
  static voltageNull = false;
  static amountNull = false;

  // Digit Control
  static amperageDigits = 10;
  static voltageDigits = 10;
  static amountDigits = 10;

  // Base Description
  static model = 'Equipment Battery';

  // Description
  static amperageDescription = `${EquipmentBatteryRules.model} amperage`;
  static voltageDescription = `${EquipmentBatteryRules.model} voltaje`;
  static amountDescription = `${EquipmentBatteryRules.model} cantidad`;
}
