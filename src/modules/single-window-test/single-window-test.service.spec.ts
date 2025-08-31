import { Test, TestingModule } from '@nestjs/testing';
import { SingleWindowTestService } from './single-window-test.service';

describe('SingleWindowTestService', () => {
  let service: SingleWindowTestService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SingleWindowTestService],
    }).compile();

    service = module.get<SingleWindowTestService>(SingleWindowTestService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
