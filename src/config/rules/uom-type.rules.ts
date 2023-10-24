export class UomTypeRules {
  // Unique
  static nameUnique = false;
  static descriptionUnique = false;
  // Length
  static nameLength = 100;
  static descriptionLength = 255;
  // Null
  static defaultUomNullable = true;
  static nameNullable = false;
  static descriptionNullable = false;
  static dimensionNullable = true;
  // Description
  // DefaultValue
  static dimensionDefaultValue = 0;
}
