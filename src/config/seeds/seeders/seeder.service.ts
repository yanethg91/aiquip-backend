import { Inject, Injectable } from '@nestjs/common';
import { DATA_CONNECTION } from '../../type-orm/datasource.module';
import { DataSource } from 'typeorm';
import {
  COUNTRY_SEED,
  MUNICIPALITIES_ONEI_SEED,
  PROVINCES_SEED,
} from '../seed';

@Injectable()
export class SeedService {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {}

  async seed() {
    // await this.seedCountry();
    // await this.seedProvince();
    // await this.seedMunicipality();
  }


}
