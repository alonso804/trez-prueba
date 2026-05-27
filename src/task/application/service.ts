import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { CreateTaskRequest } from '../dto/create-task';
import { GetTaskRequest } from '../dto/get-task';
import { GetTasksRequest } from '../dto/get-tasks';
import { UpdateTaskRequest } from '../dto/update-task';
import { DeleteTaskRequest } from '../dto/delete-task';
import type { TaskRepository } from 'src/task/domain/task.repository';

@Injectable()
export class TaskService {
  constructor(
    @Inject('TaskRepository') private readonly taskRepository: TaskRepository,
  ) {}

  createTask(req: CreateTaskRequest) {
    return this.taskRepository.createTask(req);
  }

  async updateTask(req: UpdateTaskRequest) {
    const task = await this.taskRepository.updateTask(req);

    if (!task) {
      throw new HttpException(
        `Task with id <${req.id}> does not exit`,
        HttpStatus.NOT_FOUND,
      );
    }

    return task;
  }

  async getTask(req: GetTaskRequest) {
    const task = await this.taskRepository.getTask(req);

    if (!task) {
      throw new HttpException(
        `Task with id <${req.id}> does not exit`,
        HttpStatus.NOT_FOUND,
      );
    }

    return task;
  }

  getTasks(req: GetTasksRequest) {
    return this.taskRepository.getTasks(req);
  }

  deleteTask(req: DeleteTaskRequest) {
    return this.taskRepository.deleteTask(req);
  }
}
