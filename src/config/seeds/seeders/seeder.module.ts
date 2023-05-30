import {
  DATA_CONNECTION,
  DataSourceConnection,
} from '../../type-orm/datasource.module';
import { Inject, Module, OnModuleInit } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { SeedService } from './seeder.service';

@Module({
  imports: [DataSourceConnection],
  providers: [SeedService],
})
export class SeederModule implements OnModuleInit {
  constructor(
    @Inject(DATA_CONNECTION) private connection: DataSource,
    private seederService: SeedService,
  ) {}

  async onModuleInit() {
    // await this.connection.transaction(async (manager) => {
    //   await this.seederService.seed();
    // });
  }
}
