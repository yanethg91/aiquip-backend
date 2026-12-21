import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserRole } from './entities/user-role.entity';
import { UserRoleDto } from './dto/user-role.dto';
import { CreateUserRoleInput } from './dto/create-user-role.input';
import { UpdateUserRoleInput } from './dto/update-user-role.input';
import { PaginationUserRoleDto } from './dto/pagination-user-role.dto';
import { UserRoleDtoPaginateOutDto } from './dto/userroledto-paginate-out.dto';

@Injectable()
export class UserRoleService {
  constructor(
    @InjectRepository(UserRole)
    private readonly repository: Repository<UserRole>,
  ) {}

  async create(input: CreateUserRoleInput): Promise<UserRoleDto> {
    const entity = this.repository.create(input as UserRole);
    const saved = (await this.repository.save(entity)) as unknown as UserRole;
    return UserRoleDto.fromEntity(saved);
  }

  async findAll(
    args: PaginationUserRoleDto,
  ): Promise<UserRoleDtoPaginateOutDto> {
    const qb = this.repository.createQueryBuilder('ur');

    if (args.roleName) {
      qb.andWhere('ur.roleName = :roleName', { roleName: args.roleName });
    }
    if (args.level) {
      qb.andWhere('ur.level = :level', { level: args.level });
    }

    qb.orderBy('ur.createdAt', 'DESC').skip(args.skip).take(args.take);

    const [items, total] = await qb.getManyAndCount();
    const dtoItems = items.map((item) => UserRoleDto.fromEntity(item));

    return new UserRoleDtoPaginateOutDto(
      dtoItems,
      total,
      Math.floor(args.skip / args.take) + 1,
      args.take,
    );
  }

  async findById(id: string): Promise<UserRoleDto> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity)
      throw new NotFoundException(`UserRole con ID ${id} no encontrado`);
    return UserRoleDto.fromEntity(entity);
  }

  async findByEntityAndYear(
    entityCode: string,
    year: string,
  ): Promise<UserRoleDto[]> {
    const entities = await this.repository.find({
      order: { createdAt: 'DESC' },
    });
    return entities.map((entity) => UserRoleDto.fromEntity(entity));
  }

  async update(input: UpdateUserRoleInput): Promise<UserRoleDto> {
    const entity = await this.repository.findOne({ where: { id: input.id } });
    if (!entity)
      throw new NotFoundException(`UserRole con ID ${input.id} no encontrado`);
    Object.assign(entity, input);
    const saved = (await this.repository.save(entity)) as unknown as UserRole;
    return UserRoleDto.fromEntity(saved);
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repository.softDelete(id);
    return (result.affected ?? 0) > 0;
  }
}
