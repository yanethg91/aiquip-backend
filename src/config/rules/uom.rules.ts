export class UomRules {
  // Unique
  static nameUnique = true;
  static symbolUnique = false;
  static descriptionUnique = true;

  // Length
  static nameLength = 50;
  static symbolLength = 50;
  static descriptionLength = 255;

  // Null
  static uomTypeNullable = false;
  static uomSystemNullable = false;
  static nameNullable = false;
  static uomLengthNullable = true;
  static uomMassNullable = true;
  static uomTimeNullable = true;
  static uomElectricCurrentNullable = true;
  static uomThermodynamicTemperatureNullable = true;
  static uomAmountOfSubstanceNullable = true;
  static uomLuminousIntensityNullable = true;
  static symbolNullable = true;
  static descriptionNullable = true;
  static factorFromBaseNullable = true;
  static factorToBaseNullable = true;
  static constantFromBaseNullable = true;
  static constantToBaseBaseNullable = true;

  // Description

  // DefaultValue
  static factorFromBaseDefaultValue = 1;
  static factorToBaseDefaultValue = 1;
  static constantFromBaseDefaultValue = 0;
  static constantToBaseDefaultValue = 0;
}
