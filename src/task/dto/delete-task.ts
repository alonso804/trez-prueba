import z from 'zod';

export const deleteTaskSchema = z.object({
  id: z.string(),
});

export type DeleteTaskRequest = z.infer<typeof deleteTaskSchema>;

export type DeleteTaskResponse = {
  id: string;
};
