import { Module } from '@nestjs/common';
import { DowngradeComponentService } from './downgrade-component.service';
import { DowngradeComponentResolver } from './downgrade-component.resolver';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceConnection } from 'src/config/type-orm/datasource.module';
import { DowngradeComponentProfile } from './mapper/downgrade-component-profile';
import { DowngradeComponent } from './entities/downgrade-component.entity';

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
