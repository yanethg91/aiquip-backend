import * as length from './length.seed.json';
import * as time from './time.seed.json';
import * as mass from './mass.seed.json';
import * as temperature from './temperature.seed.json';
import * as unit from './unit.seed.json';
import * as derived from './derived.seed.json';
import * as uomType from './uom-type.seed.json';

export const UOM_SEED = [
  ...time.timeSeed,
  ...mass.massSeed,
  ...length.lengthSeed,
  ...temperature.temperatureSeed,
  ...unit.unitSeed,
  ...derived.areaSeed,
];

export const UOM_TYPE_SEED = [...uomType.uomTypeSeed];
