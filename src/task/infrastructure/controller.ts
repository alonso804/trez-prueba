import { TaskService } from '../application/service';
import { createTaskSchema, type CreateTaskRequest } from '../dto/create-task';
import { updateTaskSchema, type UpdateTaskRequest } from '../dto/update-task';
import { getTaskSchema, type GetTaskRequest } from '../dto/get-task';
import { getTasksSchema, type GetTasksRequest } from '../dto/get-tasks';
import { deleteTaskSchema, type DeleteTaskRequest } from '../dto/delete-task';
import { validateSchema } from '../helpers/utils/zod-validator';
import { Injectable } from '@nestjs/common';

@Injectable()
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  async createTask(req: CreateTaskRequest) {
    const parsedReq = await validateSchema(createTaskSchema, req);

    return this.taskService.createTask(parsedReq);
  }

  async updateTask(req: UpdateTaskRequest) {
    const parsedReq = await validateSchema(updateTaskSchema, req);

    return this.taskService.updateTask(parsedReq);
  }

  async getTask(req: GetTaskRequest) {
    const parsedReq = await validateSchema(getTaskSchema, req);

    return this.taskService.getTask(parsedReq);
  }

  async getTasks(req: GetTasksRequest) {
    const parsedReq = await validateSchema(getTasksSchema, req);

    return this.taskService.getTasks(parsedReq);
  }

  async deleteTask(req: DeleteTaskRequest) {
    const parsedReq = await validateSchema(deleteTaskSchema, req);

    return this.taskService.deleteTask(parsedReq);
  }
}
