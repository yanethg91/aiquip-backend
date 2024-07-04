import {
  CrudServiceBase,
  PaginateDTO,
  Pagination,
} from '@ai-package/nest-common';
import { NatsClientService } from '@ai-package/trace-nats';
import { Inject, Injectable } from '@nestjs/common';
import { PROJECT_INFO } from 'src/common/const/project-info.const';
import { DATA_CONNECTION } from 'src/config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { CreateCountryInput } from './dto/create-country.dto';
import { CountryPaginationDtoOut } from './dto/pagination-country.dto';
import { Country } from './entities/country.entity';

@Injectable()
export class CountryService extends CrudServiceBase<Country> {
  constructor(
    @Inject(DATA_CONNECTION) private connection: DataSource,
    private natsService: NatsClientService,
  ) {
    super(connection.getRepository(Country));
  }

  async findAllPagination(
    paginate: PaginateDTO,
  ): Promise<CountryPaginationDtoOut> {
    const {
      skip,
      take,
      searchFields,
      sortField,
      orSearchFields,
      select,
      reports,
    } = paginate;

    this.natsService.send({
      application: PROJECT_INFO.name,
      date: new Date(),
      description: {
        data: { paginate },
        method: 'findAllPagination',
        module: CountryService.name,
      },
      entity: 'Sandbox',
      ipClient: 'Sandbox',
      traceType: 'acceso',
      user: 'Emilio',
    });

    return await Pagination.paginate(
      skip,
      take,
      searchFields,
      sortField,
      this.connection.getRepository(Country).createQueryBuilder('country'),
      orSearchFields,
      select,
      reports,
    );
  }

  async findOne(id: string): Promise<Country> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(Country).findOneOrFail({
        where: {
          id: id,
        },
      });
    });
  }

  async createCountry(createCountry: CreateCountryInput): Promise<Country> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager
        .getRepository(Country)
        .save(createCountry);
    });
  }

  // async updateCountry(updateCountry: UpdateCountryInput): Promise<CountryDto> {
  //   return await this.connection.transaction(async (transactionManager) => {
  //     const countryOnDB = await transactionManager
  //       .getRepository(Country)
  //       .findOne({
  //         where: {
  //           id: updateCountry.id,
  //         },
  //       });

  //     reasign(updateCountry, countryOnDB, ['id']);

  //     return await transactionManager.getRepository(Country).save(countryOnDB);
  //   });
  // }

  // async remove(ids: string[]): Promise<boolean> {
  //   ValidatorsCustom.emptyArray(ids);

  //   let leftId: Country[] = await this.findByIds(ids, true);

  //   leftId = this.excludeWithRelations(leftId, ['provinces', 'classifier']);

  //   ValidatorsCustom.errorCantElementDeleteEmpty(leftId);

  //   await this.connection
  //     .getRepository(Country)
  //     .delete(leftId.map((data) => data.id));

  //   ValidatorsCustom.errorCantDeleteAllElements(ids, leftId);

  //   return true;
  // }
}
