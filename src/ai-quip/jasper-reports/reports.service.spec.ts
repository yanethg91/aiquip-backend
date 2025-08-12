import { Test, TestingModule } from '@nestjs/testing';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { HttpException, HttpStatus } from '@nestjs/common';
import { of, throwError } from 'rxjs';
import { ReportsService } from './reports.service';
import { JasperResponse } from './interfaces/jasper-response.interface';

describe('ReportsService', () => {
  let service: ReportsService;
  let httpService: HttpService;
  let configService: ConfigService;

  const mockJasperResponse: JasperResponse = {
    pdf: 'base64PDFcontent',
    xls: 'base64XLScontent',
  };

  const mockHttpService = {
    post: jest.fn(),
  };

  const mockConfigService = {
    get: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ReportsService,
        {
          provide: HttpService,
          useValue: mockHttpService,
        },
        {
          provide: ConfigService,
          useValue: mockConfigService,
        },
      ],
    }).compile();

    service = module.get<ReportsService>(ReportsService);
    httpService = module.get<HttpService>(HttpService);
    configService = module.get<ConfigService>(ConfigService);

    // Configurar mocks por defecto
    mockConfigService.get.mockImplementation((key: string, defaultValue: any) => {
      const config = {
        JASPER_REPORTS_URL: 'https://minio.aicros.cu/browser/reports/JasperReports/',
        JASPER_TIMEOUT: 30000,
      };
      return config[key] || defaultValue;
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('generateReport', () => {
    it('should generate report successfully', async () => {
      // Arrange
      const fileName = 'aiquip/test.jasper';
      const data = { param1: 'value1', param2: 'value2' };
      
      mockHttpService.post.mockReturnValue(
        of({ data: mockJasperResponse })
      );

      // Act
      const result = await service.generateReport(fileName, data);

      // Assert
      expect(result).toEqual(mockJasperResponse);
      expect(mockHttpService.post).toHaveBeenCalledWith(
        'https://minio.aicros.cu/browser/reports/JasperReports/',
        { fileName, data },
        { headers: { 'Content-Type': 'application/json' } }
      );
    });

    it('should throw HttpException on network error', async () => {
      // Arrange
      const fileName = 'aiquip/test.jasper';
      const data = { param1: 'value1' };
      
      mockHttpService.post.mockReturnValue(
        throwError(() => new Error('Network error'))
      );

      // Act & Assert
      await expect(service.generateReport(fileName, data))
        .rejects
        .toThrow(HttpException);
    });

    it('should throw HttpException on timeout', async () => {
      // Arrange
      const fileName = 'aiquip/test.jasper';
      const data = { param1: 'value1' };
      
      const timeoutError = new Error('Timeout');
      timeoutError['name'] = 'TimeoutError';
      
      mockHttpService.post.mockReturnValue(
        throwError(() => timeoutError)
      );

      // Act & Assert
      await expect(service.generateReport(fileName, data))
        .rejects
        .toThrow(new HttpException(
          'Timeout al generar el reporte. El microservicio de Jasper Reports no respondió a tiempo.',
          HttpStatus.REQUEST_TIMEOUT
        ));
    });

    it('should throw HttpException on invalid response format', async () => {
      // Arrange
      const fileName = 'aiquip/test.jasper';
      const data = { param1: 'value1' };
      
      mockHttpService.post.mockReturnValue(
        of({ data: { invalidResponse: true } })
      );

      // Act & Assert
      await expect(service.generateReport(fileName, data))
        .rejects
        .toThrow(new HttpException(
          'Respuesta inválida del microservicio de reportes',
          HttpStatus.INTERNAL_SERVER_ERROR
        ));
    });
  });
});
