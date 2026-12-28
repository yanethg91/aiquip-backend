import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Mtp10 } from './mtp10.entity';
import { RgAcumuladoService } from '../mtp9/rg-acumulado.service';
import { Mtp10AvisoRgDTO } from '../mtp9/rg-acumulado.types';

@Injectable()
export class Mtp10Service extends PaginatedCrudService<Mtp10> {
  constructor(
    @InjectRepository(Mtp10) repo: Repository<Mtp10>,
    private readonly rgService: RgAcumuladoService,
  ) {
    super(repo, 'mtp10');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }

  /**
   * RF-MNT-12: el aviso de reparación general debe emitirse con al menos
   * 30 días de antelación respecto a la fecha prevista de la RG.
   */
  private static validar30Dias(data: any): void {
    if (!data || typeof data !== 'object') return;
    const fechaAviso = data.fechaAviso ?? data.fecha;
    const fechaPrevista = data.fechaPrevistaRG ?? data.fechaPrevista;
    if (!fechaAviso || !fechaPrevista) return;
    const av = new Date(String(fechaAviso).slice(0, 10));
    const pr = new Date(String(fechaPrevista).slice(0, 10));
    if (isNaN(av.getTime()) || isNaN(pr.getTime())) return;
    const dias = Math.round((pr.getTime() - av.getTime()) / 86400000);
    if (dias < 30) {
      throw new Error(
        `RF-MNT-12: el aviso debe emitirse con al menos 30 días de antelación (antelación registrada: ${dias} días)`,
      );
    }
  }

  async createWithValidation(input: any): Promise<Mtp10> {
    Mtp10Service.validar30Dias(input?.data);
    return this.create(input);
  }

  /**
   * RF-MNT-12/13: contexto RG del aviso — RG previas del equipo (MTP-9),
   * acumulado del semestre y validación de 30 días de antelación.
   */
  async rgContext(mtp10Id: number): Promise<Mtp10AvisoRgDTO> {
    const aviso = await this.findOneById(mtp10Id);
    if (!aviso) throw new Error('Aviso MTP-10 no encontrado');
    const d = aviso.data ?? {};
    const sigla = d.sigla ?? d.equipo ?? d.equipoSigla ?? null;
    const fechaPrevista = d.fechaPrevistaRG ?? d.fechaPrevista ?? null;
    const fechaAviso = d.fechaAviso ?? d.fecha ?? null;
    const year = fechaPrevista ? String(fechaPrevista).slice(0, 4) : String(new Date().getFullYear());
    const mes = fechaPrevista ? parseInt(String(fechaPrevista).slice(5, 7), 10) : new Date().getMonth() + 1;
    const semestre = mes <= 6 ? 1 : 2;

    let rgPrevias: any[] = [];
    let rgAcumuladoSemestre = 0;
    let fechaUltimaRG: string | null = null;
    if (sigla) {
      const acc = await this.rgService.acumuladoSemestre(sigla, year, semestre);
      rgPrevias = acc.incidencias;
      rgAcumuladoSemestre = acc.rgAcumuladoSemestre;
      fechaUltimaRG = acc.fechaUltimaRG;
    }

    let diasAntelacion: number | null = null;
    let validacion30Dias: boolean | null = null;
    let mensajeValidacion: string | null = null;
    if (fechaAviso && fechaPrevista) {
      const av = new Date(String(fechaAviso).slice(0, 10));
      const pr = new Date(String(fechaPrevista).slice(0, 10));
      if (!isNaN(av.getTime()) && !isNaN(pr.getTime())) {
        diasAntelacion = Math.round((pr.getTime() - av.getTime()) / 86400000);
        validacion30Dias = diasAntelacion >= 30;
        mensajeValidacion = validacion30Dias
          ? `Aviso con ${diasAntelacion} días de antelación: cumple RF-MNT-12`
          : `RF-MNT-12 incumplida: ${diasAntelacion} días de antelación (< 30)`;
      }
    } else {
      mensajeValidacion = 'Sin fechas de aviso/prevista suficientes para validar RF-MNT-12';
    }

    return {
      mtp10Id: String(mtp10Id),
      sigla,
      rgPrevias,
      rgAcumuladoSemestre,
      fechaUltimaRG,
      diasAntelacion,
      validacion30Dias,
      mensajeValidacion,
    };
  }
}
