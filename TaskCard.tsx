import { Task } from '../store/taskStore';
import { URGENCY_LEVELS } from '../const';
import { format } from 'date-fns';
import { CheckCircle2, Circle, Trash2 } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onClick?: () => void;
  onToggleComplete?: (taskId: string, completed: boolean) => void;
  onDelete?: (taskId: string) => void;
}

export default function TaskCard({
  task,
  onClick,
  onToggleComplete,
  onDelete,
}: TaskCardProps) {
  const urgency = URGENCY_LEVELS[task.urgency];

  return (
    <div
      className="card p-4 hover:shadow-md transition-all cursor-pointer group"
      onClick={onClick}
    >
      <div className="flex items-start gap-3">
        {/* Completion toggle */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleComplete?.(task.id, !task.completed);
          }}
          className="flex-shrink-0 mt-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
        >
          {task.completed ? (
            <CheckCircle2 className="w-5 h-5 text-green-500" />
          ) : (
            <Circle className="w-5 h-5" />
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3
            className={`font-semibold text-slate-900 dark:text-white truncate ${
              task.completed ? 'line-through text-slate-500 dark:text-slate-400' : ''
            }`}
          >
            {task.title}
          </h3>

          {task.description && (
            <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mt-1">
              {task.description}
            </p>
          )}

          {/* Tags */}
          {task.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {task.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag.id}
                  className="inline-block px-2 py-1 text-xs font-medium rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                >
                  {tag.name}
                </span>
              ))}
              {task.tags.length > 3 && (
                <span className="inline-block px-2 py-1 text-xs font-medium rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  +{task.tags.length - 3}
                </span>
              )}
            </div>
          )}

          {/* Due date */}
          {task.dueDate && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Due: {format(new Date(task.dueDate), 'MMM d, yyyy h:mm a')}
            </p>
          )}
        </div>

        {/* Urgency indicator and delete button */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: urgency.color }}
            title={urgency.label}
          />
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete?.(task.id);
            }}
            className="opacity-0 group-hover:opacity-100 transition-opacity btn-secondary p-1.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
