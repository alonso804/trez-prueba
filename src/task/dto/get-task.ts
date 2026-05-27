import z from 'zod';
import { Task } from '../domain/task.model';

export const getTaskSchema = z.object({
  id: z.string(),
});

export type GetTaskRequest = z.infer<typeof getTaskSchema>;

export type GetTaskResponse = Task & { id: string };
