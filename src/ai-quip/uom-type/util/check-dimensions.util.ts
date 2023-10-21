import { DataSource, Not } from 'typeorm';
import { CreateUomTypeInput } from '../dto/create-uom-type.input';
import { UomType } from '../entities/uom-type.entity';
import { DimensionError } from '../../../common/error-handler/dimension.error';

export const checkDimensionsUtil = async (
  dataSource: DataSource,
  input: CreateUomTypeInput | UomType,
) => {
  const where = {
    dimensionTime: input.dimensionTime,
    dimensionMass: input.dimensionMass,
    dimensionLength: input.dimensionLength,
    dimensionThermodynamicTemperature: input.dimensionThermodynamicTemperature,
    dimensionAmountOfSubstance: input.dimensionAmountOfSubstance,
    dimensionElectricCurrent: input.dimensionElectricCurrent,
    dimensionLuminousIntensity: input.dimensionLuminousIntensity,
  };

  if (input instanceof UomType) {
    where['id'] = Not(input.id);
  }

  const elements: number = await dataSource.getRepository(UomType).count({
    where,
  });

  if (elements > 0) {
    throw new DimensionError('Las dimensiones enviadas ya existen');
  }
};
