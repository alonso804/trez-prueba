import { CreateTaskRequest, CreateTaskResponse } from '../dto/create-task';
import { DeleteTaskRequest, DeleteTaskResponse } from '../dto/delete-task';
import { GetTaskRequest, GetTaskResponse } from '../dto/get-task';
import { GetTasksRequest, GetTasksResponse } from '../dto/get-tasks';
import { UpdateTaskRequest, UpdateTaskResponse } from '../dto/update-task';

export interface TaskRepository {
  createTask(req: CreateTaskRequest): Promise<CreateTaskResponse>;

  updateTask(data: UpdateTaskRequest): Promise<UpdateTaskResponse | null>;

  getTask(data: GetTaskRequest): Promise<GetTaskResponse | null>;

  getTasks(data: GetTasksRequest): Promise<GetTasksResponse>;

  deleteTask(data: DeleteTaskRequest): Promise<DeleteTaskResponse | null>;
}
