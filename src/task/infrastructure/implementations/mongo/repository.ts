import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { TaskRepository } from 'src/task/domain/task.repository';
import { Task, TaskDocument } from './schemas/task';
import {
  CreateTaskRequest,
  CreateTaskResponse,
} from 'src/task/dto/create-task';
import {
  UpdateTaskRequest,
  UpdateTaskResponse,
} from 'src/task/dto/update-task';
import { GetTaskRequest, GetTaskResponse } from 'src/task/dto/get-task';
import { GetTasksRequest, GetTasksResponse } from 'src/task/dto/get-tasks';
import {
  DeleteTaskRequest,
  DeleteTaskResponse,
} from 'src/task/dto/delete-task';
import { Model } from 'mongoose';
import { Task as TaskModel } from 'src/task/domain/task.model';

@Injectable()
export class TaskMongoRepository implements TaskRepository {
  constructor(
    @InjectModel(Task.name) private readonly taskModel: Model<TaskDocument>,
  ) {}

  async createTask(req: CreateTaskRequest): Promise<CreateTaskResponse> {
    const task = await this.taskModel.create(req);

    return { id: task._id.toString() };
  }

  async updateTask({
    id,
    ...req
  }: UpdateTaskRequest): Promise<UpdateTaskResponse | null> {
    const task = await this.taskModel.findByIdAndUpdate(id, req).lean();

    if (!task) {
      return null;
    }

    return { id: task._id.toString() };
  }

  #taskMapper(task: TaskDocument): TaskModel & { id: string } {
    return {
      id: task._id.toString(),
      assignedTo: task.assignedTo.toString(),
      priority: task.priority,
      status: task.status,
      title: task.title,
      description: task.description,
    };
  }

  async getTask({ id }: GetTaskRequest): Promise<GetTaskResponse | null> {
    const task = await this.taskModel.findById(id).lean();

    if (!task) {
      return null;
    }

    return this.#taskMapper(task);
  }

  async getTasks({
    priority,
    status,
    limit,
    page,
  }: GetTasksRequest): Promise<GetTasksResponse> {
    const filters: Record<string, unknown> = {};

    if (priority) {
      filters.priority = priority;
    }

    if (status) {
      filters.status = status;
    }

    const tasks = await this.taskModel
      .find(filters)
      .skip(limit * (page - 1))
      .limit(limit)
      .lean();

    return tasks.map((task) => this.#taskMapper(task));
  }

  async deleteTask({ id }: DeleteTaskRequest): Promise<DeleteTaskResponse> {
    await this.taskModel.findByIdAndDelete(id);

    return { id };
  }
}
