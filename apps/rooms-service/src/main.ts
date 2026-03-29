import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { RoomsServiceModule } from './rooms-service.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    RoomsServiceModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: [process.env.RABBITMQ_URL || 'amqp://localhost:5672'],
        queue: process.env.ROOMS_QUEUE,
        queueOptions: { durable: false },
      },
    },
  );
  await app.listen();
  console.log('Microservicio de Habitaciones...');
}
bootstrap();
