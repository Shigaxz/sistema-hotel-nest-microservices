import { Controller, Get, Post, Body, Inject, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { ClientProxy } from '@nestjs/microservices';
import { AppService } from './app.service';

@Controller('rooms')
export class AppController {
  constructor(
    @Inject('ROOMS_SERVICE') private readonly roomsClient: ClientProxy,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  createRoom(@Body() createRoomDto: any) {
    return this.roomsClient.send({ cmd: 'create_room' }, createRoomDto);
  }
}
