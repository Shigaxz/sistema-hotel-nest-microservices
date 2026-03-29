import { Controller, Get } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { RoomsServiceService } from './rooms-service.service';

@Controller()
export class RoomsServiceController {
  constructor(private readonly roomsService: RoomsServiceService) {}

  @MessagePattern({ cmd: 'create_room' })
  async handleCreateRoom(@Payload() data: any) {
    console.log('Recibido en Rooms Service:', data);
    return await this.roomsService.create(data);
  }
}
