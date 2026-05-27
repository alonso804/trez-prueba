import { IsString, IsOptional, IsEnum } from 'class-validator';

import { PRIORITY, STATUS } from 'src/helpers/constants';
import type { Priority, Status } from 'src/helpers/types';

export class CreateTaskDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(STATUS)
  status?: Status;

  @IsOptional()
  @IsEnum(PRIORITY)
  priority?: Priority;

  @IsString()
  assignedTo: string;
}
