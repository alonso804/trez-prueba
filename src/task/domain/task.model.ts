import type { Priority, Status } from 'src/helpers/types';

export type Task = {
  title: string;
  description?: string;
  status: Status;
  priority: Priority;
  assignedTo: string;
};
