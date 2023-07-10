import { Module } from '@nestjs/common';
import { DowngradeComponentService } from './downgrade-component.service';
import { DowngradeComponentResolver } from './downgrade-component.resolver';
import { DowngradeComponent } from './entities/downgrade-component.entity';
import { DowngradeComponentProfile } from './mapper/downgrade-component-profile';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from '../../config/type-orm/datasource.module';

@Module({
  imports: [
    DataSourceConnection,
    TypeOrmModule.forFeature([DowngradeComponent]),
  ],
  providers: [
    DowngradeComponentResolver,
    DowngradeComponentService,
    DowngradeComponentProfile,
  ],
})
export class DowngradeComponentModule {}
