'use client';

import { useState, useEffect, useCallback } from 'react';
import { Task, TaskFilters } from '@/types';
import { tasksAPI } from '@/services/api';
import TaskBoard from '@/components/TaskBoard';
import TaskModal from '@/components/TaskModal';
import TaskFiltersComponent from '@/components/TaskFilters';
import { Plus } from 'lucide-react';

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterLoading, setFilterLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [filters, setFilters] = useState<TaskFilters>({});

  const fetchTasks = async (showLoading = false) => {
    try {
      if (showLoading) setLoading(true);
      const data = await tasksAPI.getAll(filters);
      setTasks(data);
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
    } finally {
      if (showLoading) setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks(true); // Show loading only on initial load
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (loading) return; // Don't run on initial load
    setFilterLoading(true);
    fetchTasks(false).finally(() => setFilterLoading(false));
  }, [filters]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleCreateTask = () => {
    setEditingTask(null);
    setShowModal(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  const handleTaskSaved = () => {
    setShowModal(false);
    setEditingTask(null);
    fetchTasks(false); // Don't show loading
  };

  const handleDeleteTask = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await tasksAPI.delete(id);
        fetchTasks(false); // Don't show loading
      } catch (error) {
        console.error('Failed to delete task:', error);
      }
    }
  };

  const handleTaskUpdate = useCallback((updatedTasks: Task[]) => {
    setTasks(updatedTasks);
  }, []);

  const handleFiltersChange = useCallback((newFilters: TaskFilters) => {
    setFilters(newFilters);
  }, []);

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-20 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Task Management</h1>
        <button
          onClick={handleCreateTask}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Task
        </button>
      </div>

      <TaskFiltersComponent
        filters={filters}
        onFiltersChange={handleFiltersChange}
        loading={filterLoading}
      />

      <div className="relative">
        {filterLoading && (
          <div className="absolute top-0 right-0 z-10">
            <div className="bg-blue-500 text-white px-2 py-1 rounded text-xs">
              Updating...
            </div>
          </div>
        )}
        <TaskBoard
          tasks={tasks}
          onEditTask={handleEditTask}
          onDeleteTask={handleDeleteTask}
          onTaskUpdate={handleTaskUpdate}
        />
      </div>

      {showModal && (
        <TaskModal
          task={editingTask}
          onClose={() => {
            setShowModal(false);
            setEditingTask(null);
          }}
          onSave={handleTaskSaved}
        />
      )}
    </div>
  );
}
