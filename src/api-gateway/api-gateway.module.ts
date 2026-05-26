import { Module } from '@nestjs/common';
import { ApiGatewayController } from './api-gateway.controller';
import { ApiGatewayService } from './api-gateway.service';
import { TaskController } from 'src/task/task.controller';

@Module({
  controllers: [ApiGatewayController],
  providers: [ApiGatewayService],
  imports: [TaskController],
})
export class ApiGatewayModule {}
