import { Module } from '@nestjs/common';
import { DowngradeComponentService } from './downgrade-component.service';
import { DowngradeComponentResolver } from './downgrade-component.resolver';
import { DowngradeComponent } from './entities/downgrade-component.entity';
import { DowngradeComponentProfile } from './mapper/downgrade-component-profile';
import { TypeOrmModule } from '@nestjs/typeorm';


@Module({
  imports: [
    
    TypeOrmModule.forFeature([DowngradeComponent]),
  ],
  providers: [
    DowngradeComponentResolver,
    DowngradeComponentService,
    DowngradeComponentProfile,
  ],
})
export class DowngradeComponentModule {}
