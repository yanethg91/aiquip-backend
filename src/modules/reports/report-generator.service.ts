import { Injectable } from '@nestjs/common';
import PDFDocument = require('pdfkit');
import ExcelJS = require('exceljs');

/**
 * Generador de reportes (RF-INF-09/10): exporta cualquier listado a PDF
 * con membrete y a Excel, devolviendo base64 para que el frontend lo descargue.
 */
@Injectable()
export class ReportGeneratorService {
  async generate(input: { fileName: string; data?: string }): Promise<{ pdf?: string; xls?: string }> {
    let payload: any = {};
    try {
      payload = input.data ? JSON.parse(input.data) : {};
    } catch {
      payload = {};
    }
    const title = payload.title ?? input.fileName ?? 'Reporte aiQuip';
    const headers: string[] = payload.headers ?? payload.columns?.map((c: any) => (typeof c === 'string' ? c : c?.label ?? c?.name)) ?? [];
    const rows: any[][] = payload.rows ?? [];
    const footer = payload.footer ?? `Generado por aiQuip · ${new Date().toLocaleString('es-CU')}`;

    const pdf = await this.toPdf(title, headers, rows, footer, payload.entityName);
    const xls = await this.toXls(title, headers, rows, footer);

    return {
      pdf: pdf ? pdf.toString('base64') : undefined,
      xls: xls ? xls.toString('base64') : undefined,
    };
  }

  private async toPdf(title: string, headers: string[], rows: any[][], footer: string, entityName?: string): Promise<Buffer> {
    return new Promise((resolve, reject) => {
      const doc = new PDFDocument({ margin: 36, size: 'A4', layout: headers.length > 6 ? 'landscape' : 'portrait' });
      const chunks: Buffer[] = [];
      doc.on('data', (c) => chunks.push(c));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', reject);

      // Membrete de la entidad (RF-INF-10)
      doc.fontSize(9).fillColor('#666').text(entityName ?? 'aiQuip — Sistema de gestión de equipos', { align: 'left' });
      doc.moveDown(0.5);
      doc.fontSize(14).fillColor('#111').text(title, { align: 'left' });
      doc.moveDown(1);

      if (headers.length) {
        const startX = 36;
        const width = doc.page.width - 72;
        const colWidth = width / Math.max(headers.length, 1);
        const y = doc.y;
        doc.fontSize(8).fillColor('#222');
        headers.forEach((h, i) => {
          doc.text(String(h), startX + i * colWidth, y, { width: colWidth, ellipsis: true });
        });
        doc.moveTo(startX, doc.y + 2).lineTo(startX + width, doc.y + 2).strokeColor('#999').stroke();
        doc.moveDown(0.5);
        doc.fontSize(8).fillColor('#333');
        for (const row of rows) {
          const rowY = doc.y;
          row.forEach((cell, i) => {
            doc.text(String(cell ?? ''), startX + i * colWidth, rowY, { width: colWidth, ellipsis: true });
          });
          doc.moveDown(0.4);
          if (doc.y > doc.page.height - 60) {
            doc.addPage();
            doc.fontSize(8);
          }
        }
      } else {
        for (const row of rows) {
          doc.fontSize(9).text(JSON.stringify(row));
        }
      }

      doc.moveDown(1);
      doc.fontSize(7).fillColor('#888').text(footer, { align: 'center' });
      doc.end();
    });
  }

  private async toXls(title: string, headers: string[], rows: any[][], footer: string): Promise<Buffer> {
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet(title.slice(0, 30) || 'Reporte');
    ws.addRow([title]);
    ws.getRow(1).font = { bold: true, size: 13 };
    if (headers.length) {
      ws.addRow(headers.map((h) => String(h)));
      ws.getRow(2).font = { bold: true };
      for (const row of rows) ws.addRow(row.map((c) => (c instanceof Object ? JSON.stringify(c) : c)));
    } else {
      for (const row of rows) ws.addRow([JSON.stringify(row)]);
    }
    ws.addRow([]);
    ws.addRow([footer]);
    const buffer = await wb.xlsx.writeBuffer();
    return Buffer.from(buffer as ArrayBuffer);
  }
}
