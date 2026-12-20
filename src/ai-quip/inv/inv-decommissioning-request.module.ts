import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvDecommissioningRequest } from './entities/inv-decommissioning-request.entity';
import { InvDecommissioningRequestService } from './inv-decommissioning-request.service';
import { InvDecommissioningRequestResolver } from './inv-decommissioning-request.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([InvDecommissioningRequest])],
  providers: [
    InvDecommissioningRequestService,
    InvDecommissioningRequestResolver,
  ],
  exports: [InvDecommissioningRequestService],
})
export class InvDecommissioningRequestModule {}
