import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvTransfer } from './entities/inv-transfer.entity';
import { InvTransferService } from './inv-transfer.service';
import { InvTransferResolver } from './inv-transfer.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([InvTransfer])],
  providers: [InvTransferService, InvTransferResolver],
  exports: [InvTransferService],
})
export class InvTransferModule {}
