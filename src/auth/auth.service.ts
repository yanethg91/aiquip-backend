import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import { User, LoginResult } from './entities/user.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private readonly userRepo: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async login(username: string, password: string): Promise<LoginResult> {
    const user = await this.userRepo.findOne({ where: { username } });
    if (!user || !user.isActive) throw new UnauthorizedException('Usuario o contraseña incorrectos');
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) throw new UnauthorizedException('Usuario o contraseña incorrectos');
    const payload = { sub: user.id, username: user.username, role: user.role, legalPersonId: user.legalPersonId };
    return {
      token: this.jwtService.sign(payload),
      user: { ...user, password: undefined } as any,
    };
  }

  async register(input: { username: string; password: string; email?: string; fullName?: string; role?: string; legalPersonId?: string }): Promise<User> {
    const exists = await this.userRepo.findOne({ where: { username: input.username } });
    if (exists) throw new UnauthorizedException('El usuario ya existe');
    const user = this.userRepo.create({
      username: input.username,
      password: await bcrypt.hash(input.password, 10),
      email: input.email,
      fullName: input.fullName,
      role: (input.role as any) ?? 'OPERADOR',
      legalPersonId: input.legalPersonId,
      isActive: true,
      createdAt: new Date(),
    });
    return this.userRepo.save(user);
  }

  async me(userId: string): Promise<User | null> {
    return this.userRepo.findOne({ where: { id: userId } });
  }

  async usersPaginated(dto?: any) {
    const qb = this.userRepo.createQueryBuilder('user');
    if (dto?.skip != null) qb.skip(dto.skip);
    if (dto?.take != null) qb.take(dto.take);
    const [items, count] = await qb.getManyAndCount();
    return { count, items: items.map((u) => ({ ...u, password: undefined })) };
  }

  hash(password: string) {
    return bcrypt.hash(password, 10);
  }
}
