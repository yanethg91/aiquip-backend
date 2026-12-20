import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvDecommissioningDocument } from './entities/inv-decommissioning-document.entity';
import { InvDecommissioningDocumentService } from './inv-decommissioning-document.service';
import { InvDecommissioningDocumentResolver } from './inv-decommissioning-document.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([InvDecommissioningDocument])],
  providers: [
    InvDecommissioningDocumentService,
    InvDecommissioningDocumentResolver,
  ],
  exports: [InvDecommissioningDocumentService],
})
export class InvDecommissioningDocumentModule {}
