import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { SieCReport, SieCWorkshop, WorkshopCategory } from './sie-c-workshops.entity';
import { SieCWorkshopsService } from './sie-c-workshops.service';
import { PermanenciaTallerDTO } from './sie-c-workshops.service';
import { CreateSieCWorkshopInput, UpdateSieCWorkshopInput } from './sie-c-workshops.input';
import { ReportGeneratorService } from '../report-generator.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('SieCWorkshopPage')
export class SieCWorkshopPage {
  @Field(() => Int)
  count: number;

  @Field(() => [SieCWorkshop], { nullable: 'items' })
  items: SieCWorkshop[];
}

/** Resultado de exportación RF-REP-12 (base64 para descarga desde el frontend). */
@ObjectType('SieCReportExport')
export class SieCReportExport {
  @Field(() => String, { nullable: true })
  pdf: string;

  @Field(() => String, { nullable: true })
  xls: string;
}

@Resolver(() => SieCWorkshop)
export class SieCWorkshopsResolver {
  constructor(
    private readonly service: SieCWorkshopsService,
    private readonly generator: ReportGeneratorService,
  ) {}

  @Query(() => SieCWorkshopPage, { name: 'sieCWorkshopRecords' })
  async sieCWorkshopRecords(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  /** RF-EXP-10 + RF-REP-10: permanencia en taller por equipo (entrada NT-1 -> salida T-4). */
  @Query(() => [PermanenciaTallerDTO], { name: 'permanenciaTaller', nullable: 'items' })
  async permanenciaTaller(
    @Args('year', { type: () => String }) year: string,
    @Args('sigla', { type: () => String, nullable: true }) sigla?: string,
  ) {
    return this.service.permanenciaTaller(year, sigla);
  }

  /** RF-REP-12: cuadros SIE-C del semestre por categoría B/BC/C. */
  @Query(() => SieCReport, { name: 'sieCReport' })
  async sieCReport(
    @Args('year', { type: () => String }) year: string,
    @Args('semestre', { type: () => Int }) semestre: number,
  ) {
    return this.service.sieCReport(year, semestre);
  }

  /** RF-REP-12: exportación del informe SIE-C a Excel/PDF (generador de reportes). */
  @Mutation(() => SieCReportExport, { name: 'exportSieCReport' })
  async exportSieCReport(
    @Args('year', { type: () => String }) year: string,
    @Args('semestre', { type: () => Int }) semestre: number,
    @Args('entityName', { type: () => String, nullable: true }) entityName?: string,
  ) {
    const { headers, rows } = await this.service.exportRows(year, semestre);
    const result = await this.generator.generate({
      fileName: `SIE-C_Talleres_${year}_S${semestre}`,
      data: JSON.stringify({
        title: `Informe estatal SIE-C — Talleres por categoría (año ${year}, semestre ${semestre})`,
        headers,
        rows,
        entityName: entityName ?? 'aiQuip — Estadística de talleres',
      }),
    });
    return { pdf: result.pdf ?? null as any, xls: result.xls ?? null as any };
  }

  @Mutation(() => SieCWorkshop, { name: 'createSieCWorkshop' })
  async createSieCWorkshop(@Args('input') input: CreateSieCWorkshopInput) {
    if (!input.taller || !input.taller.trim()) throw new Error('el nombre del taller es obligatorio');
    return this.service.create(input);
  }

  @Mutation(() => SieCWorkshop, { name: 'updateSieCWorkshop' })
  async updateSieCWorkshop(@Args('input') input: UpdateSieCWorkshopInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteSieCWorkshop' })
  async deleteSieCWorkshop(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
