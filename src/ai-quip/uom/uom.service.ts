import { Inject, Injectable } from '@nestjs/common';
import { CreateUomInput } from './dto/create-uom.input';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
} from '@ai-package/nest-common';
import { UomPaginationDtoOut } from './dto/pagination-uom.dto';
import { Uom } from './entities/uom.entity';
import { Dimension } from './dto/dimension-uom.dto';
import { ConverterUomInput } from './dto/converter-uom.input';
import { ConverterDimensionInput } from './dto/converter-dimension.input';
import { UomType } from '../uom-type/entities/uom-type.entity';

@Injectable()
export class UomService extends CrudServiceBase<Uom> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(Uom));
  }

  async findAllPagination(paginate: PaginateDTO): Promise<UomPaginationDtoOut> {
    const {
      skip,
      take,
      searchFields,
      sortField,
      orSearchFields,
      select,
      reports,
    } = paginate;
    return await Pagination.paginate(
      skip,
      take,
      searchFields,
      sortField,
      this.connection.getRepository(Uom).createQueryBuilder('uom'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findAllPaginationByType(
    paginate: PaginateDTO,
    uomTypeId?: string,
  ): Promise<UomPaginationDtoOut> {
    const {
      skip,
      take,
      searchFields,
      sortField,
      orSearchFields,
      select,
      reports,
    } = paginate;

    const queryBuilder = this.connection
      .getRepository(Uom)
      .createQueryBuilder('uom');

    // Realiza la unión con la tabla UomType y aplica el filtro
    if (uomTypeId) {
      console.log('Filtrando por uomTypeId:', uomTypeId);
      queryBuilder
        .leftJoinAndSelect('uom.uomType', 'uomType')
        .andWhere('uomType.id = :uomTypeId', { uomTypeId });
    }

    // Solo una vez la unión con la tabla UomSystem
    queryBuilder.leftJoinAndSelect('uom.uomSystem', 'uomSystem');

    // Elimina duplicados
    queryBuilder.addSelect(select.map((s) => `${s.key} AS ${s.alias}`));

    const query = queryBuilder.getQueryAndParameters();
    console.log('Consulta generada:', query);

    return await Pagination.paginate(
      skip,
      take,
      searchFields,
      sortField,
      queryBuilder,
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<Uom> {
    return await this.connection.getRepository(Uom).findOneOrFail({
      where: {
        id: id,
      },
    });
  }

  async getOneUom(id: string): Promise<Uom> {
    const uom = await this.connection.getRepository(Uom).findOneOrFail({
      where: {
        id: id,
      },
    });
    return uom;
  }

  async createUom(createUom: CreateUomInput): Promise<Uom> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(Uom).save(createUom);
    });
  }

  calculateConvBase(value1: Uom, value2: Uom): number {
    try {
      return (
        (value1.factorToBase / value1.factorFromBase + value1.constantToBase) *
        (value2.factorFromBase / value2.factorToBase + value2.constantFromBase)
      );
    } catch (e) {
      throw Error('problema en el calculo');
    }
  }

  uomSourceDimension(uomType: UomType): Dimension {
    const dimension: Dimension = {
      dimensionTime: null,
      dimensionAmountOfSubstance: null,
      dimensionElectricCurrent: null,
      dimensionLength: null,
      dimensionLuminousIntensity: null,
      dimensionMass: null,
      dimensionThermodynamicTemperature: null,
    };
    for (const key in dimension) {
      dimension[key] = uomType[key] as number;
    }
    return dimension;
  }

  /**
   * Convert two basic or derived UM
   * @param coeficient value
   * @param source UM
   * @param target UM
   * @param dimension UM
   * @returns coeficient
   */
  async convertir(
    coeficient: number,
    source: ConverterUomInput,
    target: ConverterUomInput,
    dimension: ConverterDimensionInput,
  ): Promise<number> {
    let result = coeficient;
    let uomSource: Uom = null;
    let uomTarget: Uom = null;

    try {
      const data = [
        { s1: source?.id, s2: null, t1: target?.id, t2: null },
        {
          s1: uomSource?.uomLength?.id,
          s2: source?.uomLength,
          t1: uomTarget?.uomLength?.id,
          t2: target?.uomLength,
        },
        {
          s1: uomSource?.uomMass?.id,
          s2: source?.uomMass,
          t1: uomTarget?.uomMass?.id,
          t2: target?.uomMass,
        },
        {
          s1: uomSource?.uomTime?.id,
          s2: source?.uomTime,
          t1: uomTarget?.uomTime?.id,
          t2: target?.uomTime,
        },
        {
          s1: uomSource?.uomAmountOfSubstance?.id,
          s2: source?.uomAmountOfSustance,
          t1: uomTarget?.uomAmountOfSubstance?.id,
          t2: target?.uomAmountOfSustance,
        },
        {
          s1: uomSource?.uomElectricCurrent?.id,
          s2: source?.uomElectricCurrent,
          t1: uomTarget?.uomElectricCurrent?.id,
          t2: target?.uomElectricCurrent,
        },
        {
          s1: uomSource?.uomLuminousIntensity?.id,
          s2: source?.uomLuminouseIntensity,
          t1: uomTarget?.uomLuminousIntensity?.id,
          t2: target?.uomLuminouseIntensity,
        },
        {
          s1: uomSource?.uomThermodynamicTemperature?.id,
          s2: source?.uomThermodinamicTemperature,
          t1: uomTarget?.uomThermodynamicTemperature?.id,
          t2: target?.uomThermodinamicTemperature,
        },
      ];
      const dimensions = [];
      dimensions[0] = 1;
      dimensions[1] = dimension.dimensionLength;
      dimensions[2] = dimension.dimensionMass;
      dimensions[3] = dimension.dimensionTime;
      dimensions[4] = dimension.dimensionAmountOfSubstance;
      dimensions[5] = dimension.dimensionElectricCurrent;
      dimensions[6] = dimension.dimensionLuminousIntensity;
      dimensions[7] = dimension.dimensionThermodynamicTemperature;
      let i = 0;
      for (const datum of data) {
        if (datum.s1) {
          uomSource = await this.connection.getRepository(Uom).findOneOrFail({
            where: {
              id: datum.s1,
            },
          });
        } else if (datum.s2) {
          uomSource = await this.connection.getRepository(Uom).findOneOrFail({
            where: {
              id: datum.s2,
            },
          });
        }
        if (datum.t1) {
          uomTarget = await this.connection.getRepository(Uom).findOneOrFail({
            where: {
              id: datum.t1,
            },
          });
        } else if (datum.t2) {
          uomTarget = await this.connection.getRepository(Uom).findOneOrFail({
            where: {
              id: datum.t2,
            },
          });
        }
        if (uomSource && uomTarget) {
          if (dimensions[i] > 0)
            result *= this.calculateConvBase(uomSource, uomTarget);
          else result /= this.calculateConvBase(uomSource, uomTarget);
          uomSource = uomTarget = null;
        }
        i++;
      }
    } catch (e) {
      console.log(
        'Ha ocurrido un error con los valores insertados para la conversion.',
      );
    }
    return result;
  }
}
