import z from 'zod';
import { createTaskSchema } from './create-task';

export const updateTaskSchema = z
  .object({
    id: z.string(),
  })
  .and(createTaskSchema.partial());

export type UpdateTaskRequest = z.infer<typeof updateTaskSchema>;

export type UpdateTaskResponse = {
  id: string;
};
