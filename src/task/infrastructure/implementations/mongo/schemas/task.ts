import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, SchemaTypes } from 'mongoose';
import { PRIORITY, STATUS } from 'src/helpers/constants';
import type { Priority, Status } from 'src/helpers/types';
import { User } from './user';

@Schema({ timestamps: true })
export class Task {
  @Prop({ type: String, required: true })
  title: string;

  @Prop({ type: String, required: false })
  description?: string;

  @Prop({ type: String, enum: STATUS, default: STATUS.PENDING })
  status: Status;

  @Prop({ type: String, enum: PRIORITY, default: PRIORITY.LOW })
  priority: Priority;

  @Prop({ type: SchemaTypes.ObjectId, ref: User.name, required: true })
  assignedTo: string;
}

export type TaskDocument = Task & Document;

export const TaskSchema = SchemaFactory.createForClass(Task);
