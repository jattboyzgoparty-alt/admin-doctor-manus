import { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { useTaskStore } from '../store/taskStore';
import { tasksAPI, tagsAPI } from '../utils/api';
import { LogOut, Plus, Settings, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import CreateTaskModal from '../components/CreateTaskModal';
import TaskCard from '../components/TaskCard';
import TaskFilter from '../components/TaskFilter';
import CalendarView from '../components/CalendarView';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { tasks, setTasks, tags, setTags } = useTaskStore();
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();

  // Filters
  const [urgencyFilter, setUrgencyFilter] = useState<string[]>([]);
  const [tagFilter, setTagFilter] = useState<string[]>([]);
  const [showCompleted, setShowCompleted] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [tasksRes, tagsRes] = await Promise.all([
        tasksAPI.getAll(),
        tagsAPI.getAll(),
      ]);
      setTasks(tasksRes.data);
      setTags(tagsRes.data);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateTask = async (data: any) => {
    try {
      const response = await tasksAPI.create({
        ...data,
        tagIds: data.tags, // Convert tag names to IDs if needed
      });
      await loadData();
      setIsModalOpen(false);
    } catch (error) {
      console.error('Failed to create task:', error);
    }
  };

  const handleToggleComplete = async (taskId: string, completed: boolean) => {
    try {
      await tasksAPI.update(taskId, { completed });
      await loadData();
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    try {
      await tasksAPI.delete(taskId);
      await loadData();
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (!showCompleted && task.completed) return false;
    if (urgencyFilter.length > 0 && !urgencyFilter.includes(task.urgency))
      return false;
    if (tagFilter.length > 0) {
      const hasTag = task.tags.some((t) => tagFilter.includes(t.id));
      if (!hasTag) return false;
    }
    if (selectedDate) {
      if (!task.dueDate) return false;
      const taskDate = new Date(task.dueDate);
      const isSameDay =
        taskDate.getFullYear() === selectedDate.getFullYear() &&
        taskDate.getMonth() === selectedDate.getMonth() &&
        taskDate.getDate() === selectedDate.getDate();
      if (!isSameDay) return false;
    }
    return true;
  });

  // Sort tasks by urgency and due date
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    const urgencyOrder = { orange: 0, yellow: 1, green: 2 };
    const urgencyDiff =
      urgencyOrder[a.urgency as keyof typeof urgencyOrder] -
      urgencyOrder[b.urgency as keyof typeof urgencyOrder];
    if (urgencyDiff !== 0) return urgencyDiff;

    if (a.dueDate && b.dueDate) {
      return a.dueDate - b.dueDate;
    }
    return a.dueDate ? -1 : 1;
  });

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Header */}
      <header className="card border-b rounded-none sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Admin Doctor
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Welcome, {user?.firstName} {user?.lastName}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/settings')}
              className="btn-secondary p-2"
              title="Settings"
            >
              <Settings className="w-5 h-5" />
            </button>
            <button
              onClick={handleLogout}
              className="btn-secondary p-2"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            Tasks
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() =>
                setViewMode(viewMode === 'list' ? 'calendar' : 'list')
              }
              className="btn-secondary flex items-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              {viewMode === 'list' ? 'Calendar' : 'List'}
            </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="btn-primary flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              New Task
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Filters and Calendar */}
          <div className="lg:col-span-1 space-y-4">
            {viewMode === 'calendar' && (
              <CalendarView
                tasks={tasks}
                onDateSelect={setSelectedDate}
                selectedDate={selectedDate}
              />
            )}
            <TaskFilter
              urgency={urgencyFilter}
              tags={tagFilter}
              showCompleted={showCompleted}
              onUrgencyChange={setUrgencyFilter}
              onTagsChange={setTagFilter}
              onShowCompletedChange={setShowCompleted}
              availableTags={tags}
            />
          </div>

          {/* Main Content - Tasks List */}
          <div className="lg:col-span-3">
            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-slate-600 dark:text-slate-400">
                  Loading tasks...
                </p>
              </div>
            ) : sortedTasks.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-slate-600 dark:text-slate-400">
                  {tasks.length === 0
                    ? 'No tasks yet. Create one to get started!'
                    : 'No tasks match your filters.'}
                </p>
              </div>
            ) : (
              <div className="grid gap-4">
                {sortedTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onClick={() => navigate(`/task/${task.id}`)}
                    onToggleComplete={handleToggleComplete}
                    onDelete={handleDeleteTask}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Create Task Modal */}
      <CreateTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateTask}
      />
    </div>
  );
}
