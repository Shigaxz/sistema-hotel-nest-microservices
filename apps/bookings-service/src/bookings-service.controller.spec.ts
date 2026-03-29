import { Test, TestingModule } from '@nestjs/testing';
import { BookingsServiceController } from './bookings-service.controller';
import { BookingsServiceService } from './bookings-service.service';

describe('BookingsServiceController', () => {
  let bookingsServiceController: BookingsServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [BookingsServiceController],
      providers: [BookingsServiceService],
    }).compile();

    bookingsServiceController = app.get<BookingsServiceController>(BookingsServiceController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(bookingsServiceController.getHello()).toBe('Hello World!');
    });
  });
});
