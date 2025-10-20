import { Test, TestingModule } from '@nestjs/testing';
import { PreviousHistoryController } from './previous-history.controller';
import { PreviousHistoryService } from './previous-history.service';

describe('PreviousHistoryController', () => {
  let controller: PreviousHistoryController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PreviousHistoryController],
      providers: [PreviousHistoryService],
    }).compile();

    controller = module.get<PreviousHistoryController>(PreviousHistoryController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
