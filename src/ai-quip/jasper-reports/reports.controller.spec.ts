import { Test, TestingModule } from '@nestjs/testing';
import { HttpException, HttpStatus } from '@nestjs/common';
import { Response } from 'express';
import { ReportsController } from './reports.controller';
import { ReportsService } from './reports.service';
import { GenerateReportDto } from './dto/generate-report.dto';

describe('ReportsController', () => {
  let controller: ReportsController;
  let reportsService: ReportsService;

  const mockReportsService = {
    generateReport: jest.fn(),
  };

  const mockResponse = {
    set: jest.fn(),
    send: jest.fn(),
    status: jest.fn().mockReturnThis(),
    json: jest.fn(),
  } as unknown as Response;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ReportsController],
      providers: [
        {
          provide: ReportsService,
          useValue: mockReportsService,
        },
      ],
    }).compile();

    controller = module.get<ReportsController>(ReportsController);
    reportsService = module.get<ReportsService>(ReportsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('generateReport', () => {
    it('should generate PDF report successfully', async () => {
      // Arrange
      const generateReportDto: GenerateReportDto = {
        fileName: 'aiquip/test.jasper',
        data: { param1: 'value1' },
        type: 'pdf',
      };

      const mockReportData = {
        pdf: Buffer.from('PDF content').toString('base64'),
        xls: Buffer.from('XLS content').toString('base64'),
      };

      mockReportsService.generateReport.mockResolvedValue(mockReportData);

      // Act
      await controller.generateReport(generateReportDto, mockResponse);

      // Assert
      expect(mockReportsService.generateReport).toHaveBeenCalledWith(
        generateReportDto.fileName,
        generateReportDto.data
      );
      expect(mockResponse.set).toHaveBeenCalledWith(
        expect.objectContaining({
          'Content-Type': 'application/pdf',
          'Content-Disposition': 'attachment; filename="aiquip/test.pdf"',
        })
      );
      expect(mockResponse.send).toHaveBeenCalledWith(
        expect.any(Buffer)
      );
    });

    it('should generate Excel report successfully', async () => {
      // Arrange
      const generateReportDto: GenerateReportDto = {
        fileName: 'aiquip/test.jasper',
        data: { param1: 'value1' },
        type: 'xls',
      };

      const mockReportData = {
        pdf: Buffer.from('PDF content').toString('base64'),
        xls: Buffer.from('XLS content').toString('base64'),
      };

      mockReportsService.generateReport.mockResolvedValue(mockReportData);

      // Act
      await controller.generateReport(generateReportDto, mockResponse);

      // Assert
      expect(mockReportsService.generateReport).toHaveBeenCalledWith(
        generateReportDto.fileName,
        generateReportDto.data
      );
      expect(mockResponse.set).toHaveBeenCalledWith(
        expect.objectContaining({
          'Content-Type': 'application/vnd.ms-excel',
          'Content-Disposition': 'attachment; filename="aiquip/test.xls"',
        })
      );
      expect(mockResponse.send).toHaveBeenCalledWith(
        expect.any(Buffer)
      );
    });

    it('should handle service errors appropriately', async () => {
      // Arrange
      const generateReportDto: GenerateReportDto = {
        fileName: 'aiquip/test.jasper',
        data: { param1: 'value1' },
        type: 'pdf',
      };

      const serviceError = new HttpException(
        'Service unavailable',
        HttpStatus.SERVICE_UNAVAILABLE
      );

      mockReportsService.generateReport.mockRejectedValue(serviceError);

      // Act
      await controller.generateReport(generateReportDto, mockResponse);

      // Assert
      expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.SERVICE_UNAVAILABLE);
      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          statusCode: HttpStatus.SERVICE_UNAVAILABLE,
          message: 'Service unavailable',
          error: 'Report Generation Error',
        })
      );
    });
  });

  describe('generateBothFormats', () => {
    it('should return both PDF and Excel formats', async () => {
      // Arrange
      const generateReportDto: GenerateReportDto = {
        fileName: 'aiquip/test.jasper',
        data: { param1: 'value1' },
      };

      const mockReportData = {
        pdf: 'base64PDFcontent',
        xls: 'base64XLScontent',
      };

      mockReportsService.generateReport.mockResolvedValue(mockReportData);

      // Act
      const result = await controller.generateBothFormats(generateReportDto);

      // Assert
      expect(result).toEqual(
        expect.objectContaining({
          success: true,
          fileName: generateReportDto.fileName,
          data: mockReportData,
          timestamp: expect.any(String),
        })
      );
    });

    it('should throw HttpException on service error', async () => {
      // Arrange
      const generateReportDto: GenerateReportDto = {
        fileName: 'aiquip/test.jasper',
        data: { param1: 'value1' },
      };

      const serviceError = new HttpException(
        'Service error',
        HttpStatus.INTERNAL_SERVER_ERROR
      );

      mockReportsService.generateReport.mockRejectedValue(serviceError);

      // Act & Assert
      await expect(controller.generateBothFormats(generateReportDto))
        .rejects
        .toThrow(serviceError);
    });
  });
});
