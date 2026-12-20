import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvTechnicalSheet } from './entities/inv-technical-sheet.entity';
import { InvTechnicalSheetService } from './inv-technical-sheet.service';
import { InvTechnicalSheetResolver } from './inv-technical-sheet.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([InvTechnicalSheet])],
  providers: [InvTechnicalSheetService, InvTechnicalSheetResolver],
  exports: [InvTechnicalSheetService],
})
export class InvTechnicalSheetModule {}
