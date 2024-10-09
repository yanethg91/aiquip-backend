import { Inject, Injectable } from '@nestjs/common';
import { CreateFavoriteInput } from './dto/create-favorite.input';
import { UpdateFavoriteInput } from './dto/update-favorite.input';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { DataSource } from 'typeorm';
import { CrudServiceBase } from '@ai-package/nest-common';
import { Favorite } from './entities/favorite.entity';

@Injectable()
export class FavoriteService extends CrudServiceBase<Favorite> {
  constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {
    super(connection.getRepository(Favorite));
  }

  async create(createFavoriteInput: CreateFavoriteInput, mail: string) {
    return await this.connection.transaction(async (transaction) => {
      if (createFavoriteInput.default) {
        await transaction
          .getRepository(Favorite)
          .update({}, { default: false });
      }
      return await transaction.getRepository(Favorite).save({
        ...createFavoriteInput,
        mail,
      });
    });
  }

  async findAll(mail: string): Promise<Favorite[]> {
    return await this.connection.getRepository(Favorite).find({
      where: [
        {
          user: mail,
        },
        { public: true },
      ],
    });
  }

  async update(updateFavoriteInput: UpdateFavoriteInput): Promise<Favorite> {
    const object = await this.connection
      .getRepository(Favorite)
      .preload(updateFavoriteInput);
    return await this.connection.transaction(async (transaction) => {
      return await transaction.getRepository(Favorite).save(object);
    });
  }

  async remove(id: string): Promise<boolean> {
    await this.connection.transaction(async (transaction) => {
      await transaction.getRepository(Favorite).delete(id);
    });
    return true;
  }
}
