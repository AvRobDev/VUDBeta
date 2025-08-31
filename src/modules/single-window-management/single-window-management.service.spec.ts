import { Test, TestingModule } from '@nestjs/testing';
import { SingleWindowManagementService } from './single-window-management.service';

describe('SingleWindowManagementService', () => {
  let service: SingleWindowManagementService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SingleWindowManagementService],
    }).compile();

    service = module.get<SingleWindowManagementService>(SingleWindowManagementService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
