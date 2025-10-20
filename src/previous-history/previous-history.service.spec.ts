import { Test, TestingModule } from '@nestjs/testing';
import { PreviousHistoryService } from './previous-history.service';

describe('PreviousHistoryService', () => {
  let service: PreviousHistoryService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PreviousHistoryService],
    }).compile();

    service = module.get<PreviousHistoryService>(PreviousHistoryService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
