import { forwardRef, Module } from '@nestjs/common';
import { RabbitMQPublisher } from './rabbitmq.publisher';
import { ProducerModule } from './producer/producer.module';

@Module({
  providers: [RabbitMQPublisher],
  exports: [RabbitMQPublisher],
})
export class RabbitMQModule {}
