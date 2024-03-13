export class EquipmentWheelRules {
  // Unique
  static rinUnique = false;
  static measureUnique = false;
  static amountUnique = false;

  // Null
  static rinNull = false;
  static measureNull = false;
  static amountNull = false;

  // Digit Control
  static rinDigits = 10;
  static measureDigits = 10;
  static amountDigits = 10;

  // Base Description
  static model = 'Equipment Battery';

  // Description
  static rinDescription = `${EquipmentWheelRules.model} rin`;
  static measureDescription = `${EquipmentWheelRules.model} voltaje`;
  static amountDescription = `${EquipmentWheelRules.model} cantidad`;
}
