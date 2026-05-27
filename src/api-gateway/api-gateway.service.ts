import { Injectable } from '@nestjs/common';
import { TaskController } from 'src/task/infrastructure/controller';
import { CreateTaskDto } from './dto/create-task';
import { UpdateTaskDto } from './dto/update-task';
import { GetTasksDto } from './dto/get-tasks';

@Injectable()
export class ApiGatewayService {
  constructor(private readonly taskController: TaskController) {}

  createTask(task: CreateTaskDto) {
    return this.taskController.createTask(task);
  }

  updateTask(id: string, task: UpdateTaskDto) {
    return this.taskController.updateTask({ id, ...task });
  }

  getTask(id: string) {
    return this.taskController.getTask({ id });
  }

  getTasks(filters: GetTasksDto) {
    return this.taskController.getTasks(filters);
  }

  deleteTask(id: string) {
    return this.taskController.deleteTask({ id });
  }
}
