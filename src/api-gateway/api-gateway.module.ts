import { Module } from '@nestjs/common';
import { ApiGatewayController } from './api-gateway.controller';
import { ApiGatewayService } from './api-gateway.service';
import { TaskController } from 'src/task/infrastructure/controller';

@Module({
  controllers: [ApiGatewayController],
  providers: [ApiGatewayService, TaskController],
  imports: [TaskController],
})
export class ApiGatewayModule {}
