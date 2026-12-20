import { Inject, Injectable } from '@nestjs/common';
import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
  ValidatorsCustom,
} from '@ai-package/nest-common';
import { EquipmentHourlyCostProfile } from './entities/equipment-hourly-cost-profile.entity';
import { EquipmentHourlyCostProfilePartida } from './entities/equipment-hourly-cost-profile-partida.entity';
import { DataSource, Repository } from 'typeorm';
import { EquipmentHourlyCostProfilePaginationDtoOut } from './dto/pagination-equipment-hourly-cost-profile.dto';
import {
  CreateEquipmentHourlyCostProfileInput,
  CreatePartidaInput,
} from './dto/create-equipment-hourly-cost-profile.input';
import { UpdateEquipmentHourlyCostProfileInput } from './dto/update-equipment-hourly-cost-profile.input';
import { reasign } from '../../config/util/algorithm/reasign';
import { HourlyRateCalculationResult } from '../calculation-service/dto/calculation.dto';
import { PartidaOrigen } from './entities/equipment-hourly-cost-profile-partida.entity';

@Injectable()
export class EquipmentHourlyCostProfileService extends CrudServiceBase<EquipmentHourlyCostProfile> {
  constructor(@Inject(DataSource) private connection: DataSource) {
    super(connection.getRepository(EquipmentHourlyCostProfile));
  }

  private get partidaRepository(): Repository<EquipmentHourlyCostProfilePartida> {
    return this.connection.getRepository(EquipmentHourlyCostProfilePartida);
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<EquipmentHourlyCostProfilePaginationDtoOut> {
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
      this.connection
        .getRepository(EquipmentHourlyCostProfile)
        .createQueryBuilder('equipmentHourlyCostProfile'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<EquipmentHourlyCostProfile> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(EquipmentHourlyCostProfile)
        .findOne({
          where: { id },
          relations: ['partidas'],
        });
    });
  }

  async createEquipmentHourlyCostProfile(
    createEquipmentHourlyCostProfile: CreateEquipmentHourlyCostProfileInput,
  ): Promise<EquipmentHourlyCostProfile> {
    return await this.connection.transaction(async (transactionManager) => {
      const { partidas, ...profileData } = createEquipmentHourlyCostProfile;

      const profile = transactionManager
        .getRepository(EquipmentHourlyCostProfile)
        .create(profileData);
      const savedProfile = await transactionManager
        .getRepository(EquipmentHourlyCostProfile)
        .save(profile);

      // Guardar partidas si se proporcionan
      if (partidas && partidas.length > 0) {
        const partidaEntities = partidas.map((p) =>
          transactionManager
            .getRepository(EquipmentHourlyCostProfilePartida)
            .create({
              ...p,
              profileId: savedProfile.id,
            }),
        );
        await transactionManager
          .getRepository(EquipmentHourlyCostProfilePartida)
          .save(partidaEntities);
      }

      // Recargar con relaciones
      return await transactionManager
        .getRepository(EquipmentHourlyCostProfile)
        .findOne({
          where: { id: savedProfile.id },
          relations: ['partidas'],
        });
    });
  }

  async updateEquipmentHourlyCostProfile(
    updateEquipmentHourlyCostProfile: UpdateEquipmentHourlyCostProfileInput,
  ): Promise<EquipmentHourlyCostProfile> {
    return await this.connection.transaction(async (transactionManager) => {
      const { partidas, id, ...updateData } = updateEquipmentHourlyCostProfile;

      const onDB = await transactionManager
        .getRepository(EquipmentHourlyCostProfile)
        .findOneOrFail({ where: { id }, relations: ['partidas'] });

      reasign(updateData, onDB, ['id']);

      const savedProfile = await transactionManager
        .getRepository(EquipmentHourlyCostProfile)
        .save(onDB);

      // Actualizar partidas si se proporcionan (reemplazo completo)
      if (partidas !== undefined) {
        // Eliminar partidas existentes
        await transactionManager
          .getRepository(EquipmentHourlyCostProfilePartida)
          .delete({ profileId: id });

        // Insertar nuevas partidas
        if (partidas.length > 0) {
          const partidaEntities = partidas.map((p) =>
            transactionManager
              .getRepository(EquipmentHourlyCostProfilePartida)
              .create({
                ...p,
                profileId: id,
              }),
          );
          await transactionManager
            .getRepository(EquipmentHourlyCostProfilePartida)
            .save(partidaEntities);
        }
      }

      return await transactionManager
        .getRepository(EquipmentHourlyCostProfile)
        .findOne({
          where: { id: savedProfile.id },
          relations: ['partidas'],
        });
    });
  }

  async removeEquipmentHourlyCostProfile(ids: string[]): Promise<boolean> {
    ValidatorsCustom.emptyArray(ids);

    const leftId: EquipmentHourlyCostProfile[] = await this.findByIds(
      ids,
      true,
    );

    ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

    await this.connection
      .getRepository(EquipmentHourlyCostProfile)
      .delete(leftId.map((data) => data.id));

    ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

    return true;
  }

  async findByEquipmentType(
    equipmentType: string,
  ): Promise<EquipmentHourlyCostProfile | null> {
    return this.connection
      .getRepository(EquipmentHourlyCostProfile)
      .createQueryBuilder('equipmentHourlyCostProfile')
      .where('equipmentHourlyCostProfile.equipmentType = :equipmentType', {
        equipmentType,
      })
      .andWhere('equipmentHourlyCostProfile.isActive = :isActive', {
        isActive: true,
      })
      .orderBy('equipmentHourlyCostProfile.effectiveDate', 'DESC')
      .getOne();
  }

  /**
   * Crea un perfil completo desde el resultado del cálculo PRECONS II
   * Incluye todas las 21 partidas con sus fórmulas, orígenes y valores
   */
  async createFromCalculationResult(
    input: CreateEquipmentHourlyCostProfileInput,
    calculationResult: HourlyRateCalculationResult,
  ): Promise<EquipmentHourlyCostProfile> {
    // Convertir calculationDetails a partidas
    const partidas: CreatePartidaInput[] =
      this.mapCalculationDetailsToPartidas(calculationResult);

    return await this.createEquipmentHourlyCostProfile({
      ...input,
      partidas,
    });
  }

  /**
   * Mapea los detalles del cálculo a las 21 partidas PRECONS II
   */
  private mapCalculationDetailsToPartidas(
    result: HourlyRateCalculationResult,
  ): CreatePartidaInput[] {
    const partidas: CreatePartidaInput[] = [];
    const { calculationDetails, ...costs } = result;

    // Mapeo de concept a grupo, numero, nombre, formula
    const conceptMap: Record<
      string,
      {
        grupo: number;
        numero: number;
        nombre: string;
        formula: string;
        origenDefault: PartidaOrigen;
      }
    > = {
      'Mano de obra': {
        grupo: 1,
        numero: 1,
        nombre: 'Mano de Obra',
        formula: 'SalarioMensual / (DíasMes × HorasDía)',
        origenDefault: PartidaOrigen.MIX,
      },
      'Cargas sociales': {
        grupo: 1,
        numero: 2,
        nombre: 'Cargas Sociales',
        formula: 'ManoObra × %CargasSociales',
        origenDefault: PartidaOrigen.CALC,
      },
      Impuestos: {
        grupo: 1,
        numero: 3,
        nombre: 'Impuestos',
        formula: 'ValorAnual / HorasAño',
        origenDefault: PartidaOrigen.AUTO,
      },
      Reparaciones: {
        grupo: 2,
        numero: 4,
        nombre: 'Reparaciones',
        formula: 'CoeficienteReparación × ValorEquipo',
        origenDefault: PartidaOrigen.AUTO,
      },
      Combustible: {
        grupo: 2,
        numero: 5,
        nombre: 'Combustible',
        formula: 'ConsumoHora × PrecioUnitario',
        origenDefault: PartidaOrigen.AUTO,
      },
      Aceite: {
        grupo: 2,
        numero: 6,
        nombre: 'Aceite',
        formula: 'ConsumoHora × PrecioUnitario',
        origenDefault: PartidaOrigen.AUTO,
      },
      Grasa: {
        grupo: 2,
        numero: 7,
        nombre: 'Grasa',
        formula: 'ConsumoHora × PrecioUnitario',
        origenDefault: PartidaOrigen.AUTO,
      },
      Depreciación: {
        grupo: 3,
        numero: 8,
        nombre: 'Depreciación',
        formula: '(ValorEquipo × (1-%Residual)) / (VidaÚtil × HorasAño)',
        origenDefault: PartidaOrigen.AUTO,
      },
      'Costo de capital': {
        grupo: 3,
        numero: 9,
        nombre: 'Costo de Capital',
        formula: 'ValorEquipo × TasaInterés × %Financiado / HorasAño',
        origenDefault: PartidaOrigen.AUTO,
      },
      Utilidad: {
        grupo: 3,
        numero: 10,
        nombre: 'Utilidad',
        formula: 'SubtotalDirecto × %Utilidad',
        origenDefault: PartidaOrigen.CALC,
      },
      'TOTAL TARIFA HORARIA': {
        grupo: 3,
        numero: 11,
        nombre: 'Tarifa Horaria Total',
        formula: 'Suma de todos los componentes',
        origenDefault: PartidaOrigen.CALC,
      },
    };

    let orden = 0;
    for (const detail of calculationDetails) {
      const mapping = conceptMap[detail.concept];
      if (mapping) {
        orden++;
        partidas.push({
          grupo: mapping.grupo,
          numero: mapping.numero,
          nombre: mapping.nombre,
          formula: mapping.formula,
          origen: mapping.origenDefault,
          valorDato1: detail.value,
          valorCalculado: detail.value,
          importeHora: detail.value,
          editable:
            mapping.origenDefault === 'MANUAL' ||
            mapping.origenDefault === 'MIX',
          orden,
          visible: true,
        });
      }
    }

    return partidas;
  }
}
