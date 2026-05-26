import z from 'zod';
import { Task } from '../schemas/task';

export const getTasksSchema = z.object({
  limit: z.union([
    z.number().int(),
    z.string().transform((val) => parseInt(val, 10)),
  ]),
  page: z.union([
    z.number().int(),
    z.string().transform((val) => parseInt(val, 10)),
  ]),
});

export type GetTasksRequest = z.infer<typeof getTasksSchema>;

export type GetTasksResponse = Task[];
