import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { ReportsService } from './reports.service';
import { ReportInput } from './dto/report-input.dto';
import { ReportOutput } from './dto/report-output.dto';

@Resolver()
export class ReportsResolver {
  constructor(private readonly reportsService: ReportsService) {}

  @Mutation(() => ReportOutput, {
    description:
      'Genera un reporte PDF y Excel utilizando el microservicio Jasper',
  })
  async generateReport(
    @Args('input') input: ReportInput,
  ): Promise<ReportOutput> {
    return await this.reportsService.generateReport(input);
  }
}
