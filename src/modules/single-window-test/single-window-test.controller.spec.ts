import { Test, TestingModule } from '@nestjs/testing';
import { SingleWindowTestController } from './single-window-test.controller';
import { SingleWindowTestService } from './single-window-test.service';

describe('SingleWindowTestController', () => {
  let controller: SingleWindowTestController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SingleWindowTestController],
      providers: [SingleWindowTestService],
    }).compile();

    controller = module.get<SingleWindowTestController>(SingleWindowTestController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
