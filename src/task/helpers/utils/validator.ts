import { HttpException, HttpStatus } from '@nestjs/common';
import z from 'zod';

export const validateSchema = async <T>(
  schema: z.ZodObject | z.ZodIntersection,
  data: T,
) => {
  const result = await schema.safeParseAsync(data);

  if (result.error) {
    throw new HttpException(result.error.issues, HttpStatus.BAD_REQUEST);
  }

  return result.data as T;
};
