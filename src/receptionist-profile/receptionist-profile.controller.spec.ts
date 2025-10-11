import { Test, TestingModule } from '@nestjs/testing';
import { ReceptionistProfileController } from './receptionist-profile.controller';
import { ReceptionistProfileService } from './receptionist-profile.service';

describe('ReceptionistProfileController', () => {
  let controller: ReceptionistProfileController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ReceptionistProfileController],
      providers: [ReceptionistProfileService],
    }).compile();

    controller = module.get<ReceptionistProfileController>(ReceptionistProfileController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
