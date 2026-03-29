import { Module } from '@nestjs/common';
import { RoomsServiceController } from './rooms-service.controller';
import { RoomsServiceService } from './rooms-service.service';

import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Room } from './entities/room.entity';

@Module({
  imports: [
        ConfigModule.forRoot({
          isGlobal: true,
          envFilePath: '.env',
        }),
      TypeOrmModule.forRootAsync({
          imports: [ConfigModule],
          inject: [ConfigService],
          useFactory: (configService: ConfigService) => ({
            type: 'postgres',
            host: configService.get<string>('DB_HOST'),
            port: configService.get<number>('DB_PORT'),
            username: configService.get<string>('DB_USER'),
            password: configService.get<string>('DB_PASSWORD'),
            database: configService.get<string>('DB_NAME'),
            entities: [Room],
            // true solo en desarrollo
            synchronize: true, 
          }),
        }),
        TypeOrmModule.forFeature([Room]),
      ],
  controllers: [RoomsServiceController],
  providers: [RoomsServiceService],
})
export class RoomsServiceModule {}
