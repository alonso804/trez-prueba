import { Module } from '@nestjs/common';
import { TaskController } from './infrastructure/controller';
import { TaskService } from './application/service';
import { MongooseModule } from '@nestjs/mongoose';
import {
  Task,
  TaskSchema,
} from './infrastructure/implementations/mongo/schemas/task';
import {
  User,
  UserSchema,
} from './infrastructure/implementations/mongo/schemas/user';
import { TaskMongoRepository } from './infrastructure/implementations/mongo/repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Task.name,
        schema: TaskSchema,
      },
      {
        name: User.name,
        schema: UserSchema,
      },
    ]),
  ],
  providers: [
    TaskService,
    TaskController,
    {
      provide: 'TaskRepository',
      useClass: TaskMongoRepository,
    },
  ],
  exports: [TaskController],
})
export class TaskModule {}
