import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsOptional } from 'class-validator';

import { PRIORITY, STATUS } from 'src/helpers/constants';
import type { Priority, Status } from 'src/helpers/types';

export class GetTasksDto {
  @IsOptional()
  @IsEnum(STATUS)
  status?: Status;

  @IsOptional()
  @IsEnum(PRIORITY)
  priority?: Priority;

  @Type(() => Number)
  @IsInt()
  limit: number;

  @Type(() => Number)
  @IsInt()
  page: number;
}
