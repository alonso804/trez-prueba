import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiGatewayService } from './api-gateway.service';
import { Task } from 'src/task/schemas/task';

@Controller('api-gateway')
export class ApiGatewayController {
  constructor(private readonly apiGatewayService: ApiGatewayService) {}

  @Post()
  createTask(@Body() body: Task) {
    return this.apiGatewayService.createTask(body);
  }

  @Patch(':id')
  updateTask(@Param('id') id: string, @Body() body: Partial<Task>) {
    return this.apiGatewayService.updateTask(id, body);
  }

  @Get(':id')
  getTask(@Param('id') id: string) {
    return this.apiGatewayService.getTask(id);
  }

  @Get()
  getTasks(@Query('page') page: string, @Query('limit') limit: string) {
    return this.apiGatewayService.getTasks(page, limit);
  }

  @Delete(':id')
  deleteTask(@Param('id') id: string) {
    return this.apiGatewayService.deleteTask(id);
  }
}
