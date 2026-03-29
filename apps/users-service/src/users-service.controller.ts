import { Controller, Get } from '@nestjs/common';
import { UsersServiceService } from './users-service.service';
import { MessagePattern } from '@nestjs/microservices/decorators/message-pattern.decorator';
import { Payload } from '@nestjs/microservices/decorators/payload.decorator';

@Controller()
export class UsersServiceController {
  constructor(private readonly usersServiceService: UsersServiceService) {}

  @MessagePattern({ cmd: 'register_user' })
  register(@Payload() data: any) {
    return this.usersServiceService.register(data);
  }

  @MessagePattern({ cmd: 'login_user' })
  login(@Payload() data: any) {
    return this.usersServiceService.login(data);
  }
}
