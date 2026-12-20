import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as fs from 'fs';
import * as path from 'path';
import { Repository } from 'typeorm';
import { StoredFile } from './storage.entity';

/**
 * Almacenamiento de documentos (MinIO-compatible con el contrato del frontend):
 * uploadFile / uploadMultipleFile / getMinioFile con bucket 'aiquip'.
 * Los archivos se guardan en disco bajo UPLOAD_DIR/<bucket>/<uuid>.
 */
@Injectable()
export class StorageService {
  constructor(@InjectRepository(StoredFile) private readonly repo: Repository<StoredFile>) {}

  private dirFor(bucket: string) {
    const dir = path.resolve(process.env.UPLOAD_DIR ?? './uploads', bucket ?? 'aiquip');
    fs.mkdirSync(dir, { recursive: true });
    return dir;
  }

  async upload(file: any, bucket: string): Promise<StoredFile> {
    const { createReadStream, filename, mimetype } = await file.promise ?? file;
    const id = this.repo.create({} as any).id ?? undefined;
    const storedId = filename.replace(/[^a-zA-Z0-9._-]/g, '_');
    const filePath = path.join(this.dirFor(bucket), storedId);
    await new Promise<void>((resolve, reject) => {
      const stream = createReadStream();
      const out = fs.createWriteStream(filePath);
      stream.pipe(out);
      out.on('finish', () => resolve());
      out.on('error', reject);
      stream.on('error', reject);
    });
    const entity = this.repo.create({
      fileName: storedId,
      bucket: bucket ?? 'aiquip',
      mimeType: mimetype,
      size: fs.existsSync(filePath) ? fs.statSync(filePath).size : 0,
      createdAt: new Date(),
    } as any);
    return this.repo.save(entity);
  }

  async uploadMany(files: any[], bucket: string): Promise<StoredFile[]> {
    const out: StoredFile[] = [];
    for (const f of files ?? []) out.push(await this.upload(f, bucket));
    return out;
  }

  /** Devuelve el contenido del documento en base64 (contrato getMinioFile.document). */
  async getMinioFile(id: string, bucket: string): Promise<string | null> {
    const entity = await this.repo.findOne({ where: { id } });
    const fileName = entity?.fileName ?? id;
    const filePath = path.join(this.dirFor(bucket ?? entity?.bucket ?? 'aiquip'), fileName);
    if (!fs.existsSync(filePath)) {
      // permitir búsqueda en todos los buckets
      const found = await this.repo.findOne({ where: [{ id }, { fileName: id }] });
      if (!found) throw new NotFoundException(`Documento ${id} no encontrado`);
      const alt = path.join(this.dirFor(found.bucket), found.fileName);
      if (!fs.existsSync(alt)) throw new NotFoundException(`Documento ${id} no encontrado`);
      return fs.readFileSync(alt).toString('base64');
    }
    return fs.readFileSync(filePath).toString('base64');
  }
}
