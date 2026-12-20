import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvComponent } from './entities/inv-component.entity';
import { InvComponentService } from './inv-component.service';
import { InvComponentResolver } from './inv-component.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([InvComponent])],
  providers: [InvComponentService, InvComponentResolver],
  exports: [InvComponentService],
})
export class InvComponentModule {}
