import { Injectable } from '@nestjs/common';
import { Task } from 'src/task/schemas/task';
import { TaskController } from 'src/task/task.controller';

@Injectable()
export class ApiGatewayService {
  constructor(private readonly taskController: TaskController) {}

  createTask(task: Task) {
    return this.taskController.createTask(task);
  }

  updateTask(id: string, task: Partial<Task>) {
    return this.taskController.updateTask({ id, ...task });
  }

  getTask(id: string) {
    return this.taskController.getTask({ id });
  }

  getTasks(page: string, limit: string) {
    return this.taskController.getTasks({
      limit: limit as unknown as number,
      page: page as unknown as number,
    });
  }

  deleteTask(id: string) {
    return this.taskController.deleteTask({ id });
  }
}
