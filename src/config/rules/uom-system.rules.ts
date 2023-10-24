export class UomSystemRules {
  // Unique
  static nameUnique = false;
  static descriptionUnique = false;
  static initialsUnique = false;
  // Length
  static nameLength = 100;
  static initialsLength = 10;
  static descriptionLength = 255;
  // Null
  static defaultUomNullable = true;
  static nameNullable = false;
  static initialsNullable = true;
  static descriptionNullable = true;
  static dimensionNullable = true;
  // Description
  // DefaultValue
  static dimensionDefaultValue = 0;
}
