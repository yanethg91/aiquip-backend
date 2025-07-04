export class EquipmentTypeRules {
  // Unique
  static codeUnique = true; // Code
  static initialsUnique = false; // Initials
  static nameUnique = true;
  static selectedToBalanceUnique = false;

  // Length
  static codeLength = 10;
  static initialsLength = 50;
  static nameLength = 100;

  // Null
  static codeNull = false;
  static initialsNull = false;
  static nameNull = false;
  static equipmentgroupNull = false;
  static selectedToBalanceNull = true;

  // Description
  static selectedToBalanceDescription =
    'Si el equipo es seleccionado o no para el balance';

  // DefaultValue
  static selectedToBalanceDefaultValue = false;
}
