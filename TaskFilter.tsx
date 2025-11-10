import { Filter, X } from 'lucide-react';
import { URGENCY_LEVELS } from '../const';

interface TaskFilterProps {
  urgency: string[];
  tags: string[];
  showCompleted: boolean;
  onUrgencyChange: (urgency: string[]) => void;
  onTagsChange: (tags: string[]) => void;
  onShowCompletedChange: (show: boolean) => void;
  availableTags: Array<{ id: string; name: string }>;
}

export default function TaskFilter({
  urgency,
  tags,
  showCompleted,
  onUrgencyChange,
  onTagsChange,
  onShowCompletedChange,
  availableTags,
}: TaskFilterProps) {
  const hasActiveFilters = urgency.length > 0 || tags.length > 0 || !showCompleted;

  return (
    <div className="card p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-slate-600 dark:text-slate-400" />
          <h3 className="font-semibold text-slate-900 dark:text-white">Filters</h3>
        </div>
        {hasActiveFilters && (
          <button
            onClick={() => {
              onUrgencyChange([]);
              onTagsChange([]);
              onShowCompletedChange(true);
            }}
            className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
          >
            <X className="w-3 h-3" />
            Clear
          </button>
        )}
      </div>

      {/* Urgency Filter */}
      <div>
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300 block mb-2">
          Urgency
        </label>
        <div className="flex flex-wrap gap-2">
          {Object.entries(URGENCY_LEVELS).map(([key, value]) => (
            <button
              key={key}
              onClick={() => {
                if (urgency.includes(key)) {
                  onUrgencyChange(urgency.filter((u) => u !== key));
                } else {
                  onUrgencyChange([...urgency, key]);
                }
              }}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                urgency.includes(key)
                  ? 'text-white'
                  : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700'
              }`}
              style={
                urgency.includes(key)
                  ? { backgroundColor: value.color }
                  : undefined
              }
            >
              {value.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tags Filter */}
      {availableTags.length > 0 && (
        <div>
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300 block mb-2">
            Tags
          </label>
          <div className="flex flex-wrap gap-2">
            {availableTags.map((tag) => (
              <button
                key={tag.id}
                onClick={() => {
                  if (tags.includes(tag.id)) {
                    onTagsChange(tags.filter((t) => t !== tag.id));
                  } else {
                    onTagsChange([...tags, tag.id]);
                  }
                }}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  tags.includes(tag.id)
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {tag.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Show Completed */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="showCompleted"
          checked={showCompleted}
          onChange={(e) => onShowCompletedChange(e.target.checked)}
          className="w-4 h-4 rounded border-slate-300 dark:border-slate-700"
        />
        <label
          htmlFor="showCompleted"
          className="text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer"
        >
          Show completed tasks
        </label>
      </div>
    </div>
  );
}
