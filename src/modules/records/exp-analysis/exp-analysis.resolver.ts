import { Args, Query, Resolver } from '@nestjs/graphql';
import { ExpAnalysisService } from './exp-analysis.service';
import { AlertaExplotacionDTO, ConsolidacionExplotacionDTO } from './exp-analysis.types';

@Resolver()
export class ExpAnalysisResolver {
  constructor(private readonly service: ExpAnalysisService) {}

  /** RF-EXP-27: alertas de explotación del año. */
  @Query(() => [AlertaExplotacionDTO], { name: 'alertasExplotacion', nullable: 'items' })
  async alertasExplotacion(
    @Args('year', { type: () => String }) year: string,
    @Args('semestre', { type: () => Number, nullable: true }) semestre?: number,
  ) {
    return this.service.alertasExplotacion(year, semestre);
  }

  /** RF-EXP-28: consolidación de explotación por brigada | ueb | empresa. */
  @Query(() => ConsolidacionExplotacionDTO, { name: 'consolidacionExplotacion' })
  async consolidacionExplotacion(
    @Args('year', { type: () => String }) year: string,
    @Args('nivel', { type: () => String }) nivel: string,
    @Args('month', { type: () => String, nullable: true }) month?: string,
  ) {
    return this.service.consolidacionExplotacion(year, nivel, month);
  }
}
