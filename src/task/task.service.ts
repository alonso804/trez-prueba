import { Injectable } from '@nestjs/common';
import { Task, TaskDocument } from './schemas/task';
import { CreateTaskRequest } from './dto/create-task';
import { GetTaskRequest } from './dto/get-task';
import { GetTasksRequest } from './dto/get-tasks';
import { UpdateTaskRequest } from './dto/update-task';
import { DeleteTaskRequest } from './dto/delete-task';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class TaskService {
  constructor(
    @InjectModel(Task.name) private readonly taskModel: Model<TaskDocument>,
  ) {}

  createTask(req: CreateTaskRequest) {
    return this.taskModel.create(req);
  }

  updateTask({ id, ...req }: UpdateTaskRequest) {
    return this.taskModel.findByIdAndUpdate(id, req);
  }

  getTask({ id }: GetTaskRequest) {
    return this.taskModel.findById(id);
  }

  getTasks({ limit, page }: GetTasksRequest) {
    return this.taskModel
      .find()
      .skip(limit * (page - 1))
      .limit(page);
  }

  deleteTask({ id }: DeleteTaskRequest) {
    return this.taskModel.findByIdAndDelete(id);
  }
}
