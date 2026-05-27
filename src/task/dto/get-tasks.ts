import z from 'zod';
import { PRIORITY, STATUS } from 'src/helpers/constants';
import { Task } from '../domain/task.model';

export const getTasksSchema = z.object({
  status: z.enum(STATUS).optional(),
  priority: z.enum(PRIORITY).optional(),
  limit: z.coerce.number().int().min(10).default(10),
  page: z.coerce.number().int().min(1).default(1),
});

export type GetTasksRequest = z.infer<typeof getTasksSchema>;

export type GetTasksResponse = Task[];
