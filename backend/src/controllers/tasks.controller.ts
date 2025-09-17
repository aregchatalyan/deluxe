import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { TasksService } from '../services';
import { CreateTaskDto, UpdateTaskDto } from '../dto';
import { TaskStatus } from '../entities';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';

@Controller('tasks')
@UseGuards(JwtAuthGuard)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  create(@Body() createTaskDto: CreateTaskDto) {
    return this.tasksService.create(createTaskDto);
  }

  @Get()
  findAll(
    @Query('search') search?: string,
    @Query('status') status?: TaskStatus,
    @Query('assignedUserId') assignedUserId?: number,
  ) {
    return this.tasksService.findAll(search, status, assignedUserId);
  }

  @Get('kanban')
  getKanbanView() {
    return this.tasksService.getTasksByStatus();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.tasksService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto) {
    return this.tasksService.update(+id, updateTaskDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tasksService.remove(+id);
  }
}

