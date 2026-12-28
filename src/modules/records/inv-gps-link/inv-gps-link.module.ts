import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvGpsLink } from './inv-gps-link.entity';
import { InvGpsLinkService } from './inv-gps-link.service';
import { InvGpsLinkResolver } from './inv-gps-link.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([InvGpsLink])],
  providers: [InvGpsLinkService, InvGpsLinkResolver],
  exports: [InvGpsLinkService],
})
export class InvGpsLinkModule {}
