import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';
import { RMQ_CONFIG } from '@shared/common';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: [RMQ_CONFIG.url],
        queue: RMQ_CONFIG.queue,
        queueOptions: {
          durable: false,
        },
      },
    },
  );

  await app.listen();
  console.log('🔐 JWT Microservice is listening on RabbitMQ');
}

bootstrap();

