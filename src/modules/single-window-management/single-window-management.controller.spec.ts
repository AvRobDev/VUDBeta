import { Test, TestingModule } from '@nestjs/testing';
import { SingleWindowManagementController } from './single-window-management.controller';
import { SingleWindowManagementService } from './single-window-management.service';

describe('SingleWindowManagementController', () => {
  let controller: SingleWindowManagementController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SingleWindowManagementController],
      providers: [SingleWindowManagementService],
    }).compile();

    controller = module.get<SingleWindowManagementController>(SingleWindowManagementController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
