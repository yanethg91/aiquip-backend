import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvWeeklyParalysis } from './entities/inv-weekly-paralysis.entity';
import { InvWeeklyParalysisService } from './inv-weekly-paralysis.service';
import { InvWeeklyParalysisResolver } from './inv-weekly-paralysis.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([InvWeeklyParalysis])],
  providers: [InvWeeklyParalysisService, InvWeeklyParalysisResolver],
  exports: [InvWeeklyParalysisService],
})
export class InvWeeklyParalysisModule {}
