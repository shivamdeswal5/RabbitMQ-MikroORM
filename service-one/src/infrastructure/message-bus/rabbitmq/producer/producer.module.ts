import { Module } from '@nestjs/common';
import { RabbitMQModule } from '../rabbitmq.module';
import { PublishMessageCommand } from '../../../cli-commands/handle-message';
import { ProducerService } from './producer.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OutboxMessage } from '../../../../domain/outbox-message/outbox-message.entity';
import { OutboxMessageRepository } from '../../../repository/outbox-message/outbox-message.repository';
import { OutboxMessageRelayService } from '../outbox-message-relay.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MikroOrmDatabaseModule } from 'src/infrastructure/database/mikro-orm';
import { MikroOrmModule } from '@mikro-orm/nestjs';

@Module({
  imports: [
    RabbitMQModule,
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    MikroOrmDatabaseModule,    
    MikroOrmModule.forFeature([OutboxMessage]),
  ],
  providers: [
    ProducerService,
    OutboxMessageRelayService,
    OutboxMessageRepository,
    PublishMessageCommand,
    MikroOrmDatabaseModule
  ],
  exports: [ProducerService],
})
export class ProducerModule {}
