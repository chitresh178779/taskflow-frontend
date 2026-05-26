import React, { useState, useEffect, useCallback } from 'react';
import { Plus, CheckSquare } from 'lucide-react';
import StatsCard from './components/StatsCard';
import Filters from './components/Filters';
import TaskList from './components/TaskList';
import CreateTaskForm from './components/CreateTaskForm';
import { getTasks, createTask, updateTask, deleteTask, getStats } from './api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [minImportanceFilter, setMinImportanceFilter] = useState(1);
  
  const [loadingTasks, setLoadingTasks] = useState(true);
  const [loadingStats, setLoadingStats] = useState(true);
  const [error, setError] = useState(null);
  
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // Fetch Stats
  const fetchStats = useCallback(async () => {
    try {
      setLoadingStats(true);
      const data = await getStats();
      setStats(data);
    } catch (err) {
      console.error('Error fetching stats:', err);
    } finally {
      setLoadingStats(false);
    }
  }, []);

  // Fetch Tasks
  const fetchTasks = useCallback(async () => {
    try {
      setLoadingTasks(true);
      setError(null);
      const data = await getTasks(statusFilter, minImportanceFilter);
      setTasks(data);
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError(err.response?.data?.error || 'Failed to connect to TaskFlow services.');
    } finally {
      setLoadingTasks(false);
    }
  }, [statusFilter, minImportanceFilter]);

  // Load Initial Data
  useEffect(() => {
    fetchTasks();
    fetchStats();
  }, [fetchTasks, fetchStats]);

  // Handle Mark Complete
  const handleMarkComplete = async (id) => {
    try {
      await updateTask(id, { status: 'completed' });
      // Update local state without full reload
      setTasks(prev => 
        prev.map(task => 
          task._id === id 
            ? { ...task, status: 'completed', priorityScore: 0 } 
            : task
        ).sort((a, b) => b.priorityScore - a.priorityScore)
      );
      // Refresh stats
      fetchStats();
    } catch (err) {
      console.error('Error completing task:', err);
    }
  };

  // Handle Delete Task
  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      // Update local state without full reload
      setTasks(prev => prev.filter(task => task._id !== id));
      // Refresh stats
      fetchStats();
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  // Handle Create Task Success
  const handleCreateSuccess = async (taskData) => {
    const newTask = await createTask(taskData);
    // Refresh task list & stats
    fetchTasks();
    fetchStats();
  };

  // Reset Filters
  const handleResetFilters = () => {
    setStatusFilter('all');
    setMinImportanceFilter(1);
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-brand">
          <div className="brand-icon-box">
            <CheckSquare size={24} />
          </div>
          <div>
            <h1 className="brand-name">TaskFlow</h1>
            <p className="brand-tagline">Smart Task Manager with Priority Scoring</p>
          </div>
        </div>

        <button
          onClick={() => setIsCreateOpen(true)}
          className="btn btn-primary btn-new-task"
        >
          <Plus size={16} />
          <span>New Task</span>
        </button>
      </header>

      {/* Stats Dashboard */}
      <StatsCard stats={stats} loading={loadingStats} />

      {/* Filters */}
      <Filters
        status={statusFilter}
        setStatus={setStatusFilter}
        minImportance={minImportanceFilter}
        setMinImportance={setMinImportanceFilter}
        onReset={handleResetFilters}
        isRefreshing={loadingTasks}
      />

      {/* Task List */}
      <TaskList
        tasks={tasks}
        loading={loadingTasks}
        error={error}
        onMarkComplete={handleMarkComplete}
        onDelete={handleDelete}
      />

      {/* Create Task Modal */}
      <CreateTaskForm
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSuccess={handleCreateSuccess}
      />
    </div>
  );
}

export default App;
