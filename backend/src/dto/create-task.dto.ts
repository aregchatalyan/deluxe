import { IsString, IsOptional, IsEnum, IsDateString, IsNumber } from 'class-validator';
import { TaskStatus } from '../entities';

export class CreateTaskDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;

  @IsOptional()
  @IsDateString()
  dueDate?: string;

  @IsOptional()
  @IsNumber()
  assignedUserId?: number;
}

