import { Inject, Injectable } from '@nestjs/common';
import { DataSource, In } from 'typeorm';
import { Pagination } from '../../config/pagination/pagination';
import { PaginateDTO } from '../../config/pagination/dto/paginate.dto';
import { Tag } from './entities/tag.entity';
import { DATA_CONNECTION } from '../../config/type-orm/datasource.module';
import { TagDto } from './dto/tag.dto';
import { ValidatorsCustom } from '../../common/validators/validators.custom';
import { MessageActionEnum } from '../../common/enums/message-action.enum';
import { reasign } from '../../config/util/algorithm/reasign';
import { PaginateOutDTO } from '../../config/pagination/dto/paginate-out.dto';
import { TagPaginationDtoOut } from './dto/pagination-tag.dto';

@Injectable()
export class TagService {
  public constructor(@Inject(DATA_CONNECTION) private connection: DataSource) {}

  async findAllPagination(paginate: PaginateDTO): Promise<TagPaginationDtoOut> {
    const {
      skip,
      take,
      searchFields,
      sortField,
      orSearchFields,
      select,
      reports,
    } = paginate;
    console.log('HERE');
    return await Pagination.paginate(
      skip,
      take,
      searchFields,
      sortField,
      this.connection.getRepository(Tag).createQueryBuilder('tag'),
      orSearchFields,
      select,
      reports,
    );
  }

  async createTag(tag: Tag): Promise<Tag> {
    return await this.connection.transaction(async (transactionManager) => {
      return await transactionManager.getRepository(Tag).save(tag);
    });
  }

  async updateTag(tagUpdate: Tag): Promise<TagDto> {
    return await this.connection.transaction(async (transactionManager) => {
      const tagOnDB = await transactionManager.getRepository(Tag).findOne({
        where: {
          id: tagUpdate.id,
        },
      });

      reasign(tagUpdate, tagOnDB, ['id']);

      return await transactionManager.getRepository(Tag).save(tagOnDB);
    });
  }

  async remove(ids: string[]): Promise<void> {
    await this.connection.transaction(async (transactionManager) => {
      ValidatorsCustom.emptyArray(ids);
      const elements = await transactionManager.getRepository(Tag).find({
        where: {
          id: In(ids),
        },
      });
      await transactionManager.getRepository(Tag).softRemove(elements);
    });
  }
}
