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
import { CreateTaskDto } from './dto/create-task';
import { UpdateTaskDto } from './dto/update-task';
import { GetTasksDto } from './dto/get-tasks';

@Controller('tasks')
export class ApiGatewayController {
  constructor(private readonly apiGatewayService: ApiGatewayService) {}

  @Post()
  createTask(@Body() body: CreateTaskDto) {
    return this.apiGatewayService.createTask(body);
  }

  @Patch(':id')
  updateTask(@Param('id') id: string, @Body() body: UpdateTaskDto) {
    return this.apiGatewayService.updateTask(id, body);
  }

  @Get(':id')
  getTask(@Param('id') id: string) {
    return this.apiGatewayService.getTask(id);
  }

  @Get()
  getTasks(@Query() pagination: GetTasksDto) {
    return this.apiGatewayService.getTasks(pagination);
  }

  @Delete(':id')
  deleteTask(@Param('id') id: string) {
    return this.apiGatewayService.deleteTask(id);
  }
}
