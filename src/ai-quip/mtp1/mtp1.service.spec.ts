import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { DEFAULT_MAPPER_TOKEN } from '@automapper/nestjs';
import { NotFoundException } from '@nestjs/common';
import { Mtp1Service } from './mtp1.service';
import { Mtp1AnnualPlan } from './entities/mtp1.entity';
import { Mtp1Dto } from './dto/mtp1.dto';
import { CreateMtp1Input } from './dto/create-mtp1.input';
import { UpdateMtp1Input } from './dto/update-mtp1.input';
import { PaginationMtp1Dto } from './dto/pagination-mtp1.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';

describe('Mtp1Service', () => {
  let service: Mtp1Service;
  let repository: any;
  let mapper: any;

  const mockEntity = {
    id: '1',
    sigla: 'EQ-001',
    planYear: '2025',
  } as Mtp1AnnualPlan;

  beforeEach(async () => {
    repository = {
      create: jest.fn().mockReturnValue(mockEntity),
      save: jest.fn().mockResolvedValue(mockEntity),
      findOne: jest.fn(),
      find: jest.fn().mockResolvedValue([mockEntity]),
      createQueryBuilder: jest.fn(),
      softDelete: jest.fn().mockResolvedValue({ affected: 1 }),
    };

    mapper = {
      map: jest.fn().mockReturnValue({ id: '1' } as Mtp1Dto),
      mapArray: jest.fn().mockReturnValue([{ id: '1' } as Mtp1Dto]),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        Mtp1Service,
        { provide: getRepositoryToken(Mtp1AnnualPlan), useValue: repository },
        { provide: DEFAULT_MAPPER_TOKEN, useValue: mapper },
      ],
    }).compile();

    service = module.get<Mtp1Service>(Mtp1Service);
  });

  describe('create', () => {
    it('should create and return a mapped dto', async () => {
      const input = {
        sigla: 'EQ-001',
        planYear: '2025',
      } as CreateMtp1Input;

      const result = await service.create(input);

      expect(repository.create).toHaveBeenCalled();
      expect(repository.save).toHaveBeenCalledWith(mockEntity);
      expect(mapper.map).toHaveBeenCalledWith(
        mockEntity,
        Mtp1AnnualPlan,
        Mtp1Dto,
      );
      expect(result).toEqual({ id: '1' });
    });
  });

  describe('findAll', () => {
    it('should return paginated results with filters', async () => {
      const mockQb = {
        andWhere: jest.fn().mockReturnThis(),
        orderBy: jest.fn().mockReturnThis(),
        addOrderBy: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        take: jest.fn().mockReturnThis(),
        getManyAndCount: jest.fn().mockResolvedValue([[mockEntity], 1]),
      };
      repository.createQueryBuilder.mockReturnValue(mockQb);

      const args = new PaginationMtp1Dto();
      args.sigla = 'EQ';
      args.planYear = '2025';
      args.status = 'DRAFT';
      args.skip = 0;
      args.take = 10;

      const result = await service.findAll(args);

      expect(mockQb.andWhere).toHaveBeenCalledTimes(3);
      expect(mockQb.skip).toHaveBeenCalledWith(0);
      expect(mockQb.take).toHaveBeenCalledWith(10);
      expect(mockQb.getManyAndCount).toHaveBeenCalled();
      expect(mapper.mapArray).toHaveBeenCalled();
      expect(result).toBeInstanceOf(PaginateOutDto);
    });

    it('should use default pagination when skip/take are undefined', async () => {
      const mockQb = {
        andWhere: jest.fn().mockReturnThis(),
        orderBy: jest.fn().mockReturnThis(),
        addOrderBy: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        take: jest.fn().mockReturnThis(),
        getManyAndCount: jest.fn().mockResolvedValue([[], 0]),
      };
      repository.createQueryBuilder.mockReturnValue(mockQb);

      const args = new PaginationMtp1Dto();

      await service.findAll(args);

      expect(mockQb.skip).toHaveBeenCalledWith(undefined);
      expect(mockQb.take).toHaveBeenCalledWith(undefined);
    });
  });

  describe('findById', () => {
    it('should return the dto when entity exists', async () => {
      repository.findOne.mockResolvedValue(mockEntity);

      const result = await service.findById('1');

      expect(repository.findOne).toHaveBeenCalledWith({ where: { id: '1' } });
      expect(mapper.map).toHaveBeenCalledWith(
        mockEntity,
        Mtp1AnnualPlan,
        Mtp1Dto,
      );
      expect(result).toEqual({ id: '1' });
    });

    it('should throw NotFoundException when entity not found', async () => {
      repository.findOne.mockResolvedValue(null);

      await expect(service.findById('999')).rejects.toThrow(NotFoundException);
    });
  });

  describe('findBySiglaAndYear', () => {
    it('should return the dto when entity exists', async () => {
      repository.findOne.mockResolvedValue(mockEntity);

      const result = await service.findBySiglaAndYear('EQ-001', '2025');

      expect(repository.findOne).toHaveBeenCalledWith({
        where: { sigla: 'EQ-001', planYear: '2025' },
      });
      expect(result).toEqual({ id: '1' });
    });

    it('should return null when entity not found', async () => {
      repository.findOne.mockResolvedValue(null);

      const result = await service.findBySiglaAndYear('EQ-999', '2025');

      expect(result).toBeNull();
    });
  });

  describe('findBySigla', () => {
    it('should return all entities for the sigla', async () => {
      repository.find.mockResolvedValue([mockEntity]);

      const result = await service.findBySigla('EQ-001');

      expect(repository.find).toHaveBeenCalledWith({
        where: { sigla: 'EQ-001' },
        order: { planYear: 'DESC' },
      });
      expect(mapper.mapArray).toHaveBeenCalled();
      expect(result).toEqual([{ id: '1' }]);
    });
  });

  describe('calculateEstimates', () => {
    it('should use first semester data when available', () => {
      const previousTwoYears = [
        { year: '2023', monthly: [{ month: 1, consumption: 100 }] },
        { year: '2024', monthly: [{ month: 1, consumption: 200 }] },
      ];
      const firstSemesterCurrent = [{ month: 1, consumption: 150 }];

      const result = service.calculateEstimates(
        previousTwoYears as any,
        firstSemesterCurrent as any,
        100,
        100,
      );

      const month1 = result.currentYear.find((m) => m.month === 1);
      expect(month1?.estimatedConsumption).toBe(150);
    });

    it('should estimate second semester when no first semester data', () => {
      const previousTwoYears = [
        { year: '2023', monthly: [{ month: 6, consumption: 100 }] },
        { year: '2024', monthly: [{ month: 6, consumption: 200 }] },
      ];
      const firstSemesterCurrent: { month: number; consumption: number }[] = [];

      const result = service.calculateEstimates(
        previousTwoYears as any,
        firstSemesterCurrent,
        100,
        100,
      );

      const month6 = result.currentYear.find((m) => m.month === 6);
      expect(month6?.estimatedConsumption).toBe(150);
    });

    it('should project plan year from current year', () => {
      const months = Array.from({ length: 12 }, (_, i) => i + 1);
      const previousTwoYears = [
        {
          year: '2023',
          monthly: months.map((m) => ({ month: m, consumption: 100 })),
        },
        {
          year: '2024',
          monthly: months.map((m) => ({ month: m, consumption: 200 })),
        },
      ];
      const firstSemesterCurrent = months
        .slice(0, 6)
        .map((m) => ({ month: m, consumption: 150 }));

      const result = service.calculateEstimates(
        previousTwoYears as any,
        firstSemesterCurrent as any,
        100,
        100,
      );

      expect(result.planYear.length).toBe(12);
      expect(result.currentYear.length).toBe(12);
    });

    it('should handle empty previous years gracefully', () => {
      const previousTwoYears: {
        year: string;
        monthly: { month: number; consumption: number }[];
      }[] = [];
      const firstSemesterCurrent: { month: number; consumption: number }[] = [];

      const result = service.calculateEstimates(
        previousTwoYears,
        firstSemesterCurrent,
        100,
        100,
      );

      expect(result.currentYear.length).toBe(0);
      expect(result.planYear.length).toBe(0);
    });
  });

  describe('calculatePlannedServices', () => {
    it('should calculate services with LITERS interval unit', () => {
      const norms = [
        {
          serviceCode: 'OIL',
          intervalValue: 1000,
          intervalUnit: 'LITERS' as const,
          isLubrication: true,
          isMaintenance: false,
          isRG: false,
        },
      ];

      const result = service.calculatePlannedServices(12000, norms as any, 0);

      expect(result.length).toBe(12);
      expect(result[0]?.serviceCode).toBe('OIL');
      expect(result[0]?.count).toBeGreaterThan(0);
    });

    it('should calculate services with HOURS interval unit', () => {
      const norms = [
        {
          serviceCode: 'FILTER',
          intervalValue: 100,
          intervalUnit: 'HOURS' as const,
          isLubrication: false,
          isMaintenance: true,
          isRG: false,
        },
      ];

      const result = service.calculatePlannedServices(10000, norms as any, 5);

      expect(result.length).toBeGreaterThan(0);
    });

    it('should calculate services with KM interval unit', () => {
      const norms = [
        {
          serviceCode: 'TIRE',
          intervalValue: 5000,
          intervalUnit: 'KM' as const,
          isLubrication: false,
          isMaintenance: false,
          isRG: true,
        },
      ];

      const result = service.calculatePlannedServices(60000, norms as any, 10);

      expect(result.length).toBeGreaterThan(0);
    });

    it('should skip norms with zero interval', () => {
      const norms = [
        {
          serviceCode: 'ZERO',
          intervalValue: 0,
          intervalUnit: 'LITERS' as const,
          isLubrication: false,
          isMaintenance: false,
          isRG: false,
        },
      ];

      const result = service.calculatePlannedServices(1000, norms as any, 0);

      expect(result.length).toBe(0);
    });

    it('should skip norms when count is zero', () => {
      const norms = [
        {
          serviceCode: 'SMALL',
          intervalValue: 1000000,
          intervalUnit: 'LITERS' as const,
          isLubrication: false,
          isMaintenance: false,
          isRG: false,
        },
      ];

      const result = service.calculatePlannedServices(100, norms as any, 0);

      expect(result.length).toBe(0);
    });

    it('should skip unknown interval units', () => {
      const norms = [
        {
          serviceCode: 'UNKNOWN',
          intervalValue: 100,
          intervalUnit: 'UNKNOWN' as any,
          isLubrication: false,
          isMaintenance: false,
          isRG: false,
        },
      ];

      const result = service.calculatePlannedServices(1000, norms as any, 0);

      expect(result.length).toBe(0);
    });
  });

  describe('update', () => {
    it('should update and return the dto when entity exists', async () => {
      repository.findOne.mockResolvedValue(mockEntity);

      const input = { id: 1, sigla: 'EQ-002' } as unknown as UpdateMtp1Input;
      const result = await service.update(input);

      expect(repository.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
      expect(repository.save).toHaveBeenCalled();
      expect(mapper.map).toHaveBeenCalled();
      expect(result).toEqual({ id: '1' });
    });

    it('should throw NotFoundException when entity not found', async () => {
      repository.findOne.mockResolvedValue(null);

      const input = { id: 999 } as unknown as UpdateMtp1Input;

      await expect(service.update(input)).rejects.toThrow(NotFoundException);
    });
  });

  describe('delete', () => {
    it('should return true when deletion affected a row', async () => {
      repository.softDelete.mockResolvedValue({ affected: 1 });

      const result = await service.delete('1');

      expect(repository.softDelete).toHaveBeenCalledWith('1');
      expect(result).toBe(true);
    });

    it('should return false when deletion affected no rows', async () => {
      repository.softDelete.mockResolvedValue({ affected: 0 });

      const result = await service.delete('1');

      expect(result).toBe(false);
    });
  });
});
