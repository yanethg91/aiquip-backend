import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvDecommissioningTransferRequest } from './entities/inv-decommissioning-transfer-request.entity';
import { InvDecommissioningTransferRequestService } from './inv-decommissioning-transfer-request.service';
import { InvDecommissioningTransferRequestResolver } from './inv-decommissioning-transfer-request.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([InvDecommissioningTransferRequest])],
  providers: [
    InvDecommissioningTransferRequestService,
    InvDecommissioningTransferRequestResolver,
  ],
  exports: [InvDecommissioningTransferRequestService],
})
export class InvDecommissioningTransferRequestModule {}
