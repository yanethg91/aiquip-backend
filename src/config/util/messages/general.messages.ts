export class GeneralMessages {
  public static fieldDescription(
    fieldName: string,
    fieldType = 'string',
  ): string {
    return `${fieldName} database column. Type: ${fieldType}`;
  }
}
