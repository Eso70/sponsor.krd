import { BadRequestException, PayloadTooLargeException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { FastifyRequest } from 'fastify';
import { BusinessAdministrationController } from './business-administration.controller';

describe('BusinessAdministrationController backup imports', () => {
  function setup(toBuffer: () => Promise<Buffer>, maxMb = 100) {
    const service = {
      importBusinesses: jest.fn().mockResolvedValue({ imported_businesses: 8 }),
      importBusiness: jest.fn(),
    };
    const controller = new BusinessAdministrationController(
      service as never,
      {} as never,
      {} as never,
      {} as never,
      new ConfigService({ BACKUP_IMPORT_MAX_MB: maxMb }),
    );
    const file = jest.fn().mockResolvedValue({ toBuffer });
    const req = { file } as unknown as FastifyRequest;
    return { controller, service, file, req };
  }

  it('reads full backups with the backup limit instead of the image limit', async () => {
    const backup = { format: 'sponsor-krd-businesses', version: 1 };
    const { controller, service, file, req } = setup(
      async () => Buffer.from(JSON.stringify(backup)),
      100,
    );

    await expect(controller.importBusiness(req)).resolves.toEqual({
      success: true,
      data: { imported_businesses: 8 },
    });
    expect(file).toHaveBeenCalledWith({
      limits: { fileSize: 100 * 1024 * 1024, files: 1 },
    });
    expect(service.importBusinesses).toHaveBeenCalledWith(backup);
  });

  it('reports an oversized backup as 413 with the configured limit', async () => {
    const { controller, req } = setup(async () => {
      throw Object.assign(new Error('request file too large'), {
        code: 'FST_REQ_FILE_TOO_LARGE',
      });
    }, 40);

    const result = controller.importBusiness(req);
    await expect(result).rejects.toBeInstanceOf(PayloadTooLargeException);
    await expect(result).rejects.toThrow('40 MB import limit');
  });

  it('still rejects files that are not JSON', async () => {
    const { controller, req } = setup(async () => Buffer.from('not json'));
    await expect(controller.importBusiness(req)).rejects.toBeInstanceOf(
      BadRequestException,
    );
  });
});
