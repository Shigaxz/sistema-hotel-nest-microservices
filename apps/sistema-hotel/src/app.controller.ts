import { Controller, Get, Post, Body, Inject, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { ClientProxy } from '@nestjs/microservices';
import { AppService } from './app.service';

// Controller para las habitaciones
@Controller('rooms')
export class RoomsController {
  constructor(
    @Inject('ROOMS_SERVICE') private readonly roomsClient: ClientProxy,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  createRoom(@Body() createRoomDto: any) {
    return this.roomsClient.send({ cmd: 'create_room' }, createRoomDto);
  }
}
// Controller para la autenticación
@Controller('auth')
export class AuthController {
  constructor(
    @Inject('USERS_SERVICE') private readonly usersClient: ClientProxy,
  ) {}

  @Post('register')
  register(@Body() authDto: any) {
    return this.usersClient.send({ cmd: 'register_user' }, authDto);
  }

  @Post('login')
  login(@Body() authDto: any) {
    return this.usersClient.send({ cmd: 'login_user' }, authDto);
  }
}
