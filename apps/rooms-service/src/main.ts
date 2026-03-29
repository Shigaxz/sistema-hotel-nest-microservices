import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { RoomsServiceModule } from './rooms-service.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    RoomsServiceModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: ['amqp://localhost:5672'],
        queue: 'rooms_queue',
        queueOptions: { durable: false },
      },
    },
  );
  await app.listen();
  console.log('Microservicio de Habitaciones...');
}
bootstrap();
