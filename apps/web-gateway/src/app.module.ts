import { Module } from "@nestjs/common";
import { ClientsModule, Transport } from "@nestjs/microservices";
import { AuthController } from "./auth/auth.controller";
import { RMQ_CONFIG } from "@shared/common";

@Module({
  imports: [
    ClientsModule.register([
      {
        name: "JWT_SERVICE",
        transport: Transport.RMQ,
        options: {
          urls: [RMQ_CONFIG.url],
          queue: RMQ_CONFIG.queue,
          queueOptions: {
            durable: false,
          },
        },
      },
    ]),
  ],
  controllers: [AuthController],
})
export class AppModule {}
