import z from 'zod';
import { PRIORITY, STATUS } from '../../helpers/constants';

export const createTaskSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  status: z.enum(STATUS).optional(),
  priority: z.enum(PRIORITY).optional(),
  assignedTo: z.string(),
});

export type CreateTaskRequest = z.infer<typeof createTaskSchema>;

export type CreateTaskResponse = {
  id: string;
};
