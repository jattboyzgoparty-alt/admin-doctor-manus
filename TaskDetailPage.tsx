import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { tasksAPI, tagsAPI, attachmentsAPI } from '../utils/api';
import { useTaskStore } from '../store/taskStore';
import { ArrowLeft, Edit2, Save, X, Share2 } from 'lucide-react';
import { format } from 'date-fns';
import FileAttachment from '../components/FileAttachment';
import { URGENCY_LEVELS, PREDEFINED_TAGS } from '../const';

export default function TaskDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { tasks } = useTaskStore();

  const [task, setTask] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editData, setEditData] = useState<any>(null);

  useEffect(() => {
    loadTask();
  }, [id]);

  const loadTask = async () => {
    try {
      if (id) {
        const response = await tasksAPI.getOne(id);
        setTask(response.data);
        setEditData(response.data);
      }
    } catch (error) {
      console.error('Failed to load task:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    if (!id) return;
    setIsSaving(true);
    try {
      await tasksAPI.update(id, editData);
      setTask(editData);
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to save task:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleUploadAttachment = async (file: File) => {
    if (!id) return;
    try {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const fileData = e.target?.result as string;
        await attachmentsAPI.upload(id, {
          fileName: file.name,
          fileType: file.type,
          fileData,
        });
        await loadTask();
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Failed to upload attachment:', error);
    }
  };

  const handleDeleteAttachment = async (attachmentId: string) => {
    if (!id) return;
    try {
      await attachmentsAPI.delete(id, attachmentId);
      await loadTask();
    } catch (error) {
      console.error('Failed to delete attachment:', error);
    }
  };

  const handleShareAttachment = (attachment: any) => {
    if (navigator.share) {
      navigator.share({
        title: attachment.fileName,
        text: `Check out this file: ${attachment.fileName}`,
        files: [
          new File([attachment.fileData], attachment.fileName, {
            type: attachment.fileType,
          }),
        ],
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950">
        <header className="card border-b rounded-none sticky top-0 z-50">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="btn-secondary p-2"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          </div>
        </header>
        <div className="flex items-center justify-center py-12">
          <p className="text-slate-600 dark:text-slate-400">Loading task...</p>
        </div>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950">
        <header className="card border-b rounded-none sticky top-0 z-50">
          <div className="max-w-4xl mx-auto px-4 py-4 flex items-center gap-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="btn-secondary p-2"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          </div>
        </header>
        <div className="flex items-center justify-center py-12">
          <p className="text-slate-600 dark:text-slate-400">Task not found</p>
        </div>
      </div>
    );
  }

  const urgency = URGENCY_LEVELS[task.urgency as keyof typeof URGENCY_LEVELS];

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Header */}
      <header className="card border-b rounded-none sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="btn-secondary p-2"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Task Details
            </h1>
          </div>
          <div className="flex gap-2">
            {isEditing ? (
              <>
                <button
                  onClick={() => {
                    setEditData(task);
                    setIsEditing(false);
                  }}
                  className="btn-secondary"
                  disabled={isSaving}
                >
                  <X className="w-5 h-5" />
                </button>
                <button
                  onClick={handleSave}
                  className="btn-primary flex items-center gap-2"
                  disabled={isSaving}
                >
                  <Save className="w-5 h-5" />
                  {isSaving ? 'Saving...' : 'Save'}
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="btn-secondary flex items-center gap-2"
              >
                <Edit2 className="w-5 h-5" />
                Edit
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="card p-6 space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Title
            </label>
            {isEditing ? (
              <input
                type="text"
                value={editData.title}
                onChange={(e) =>
                  setEditData({ ...editData, title: e.target.value })
                }
                className="input"
              />
            ) : (
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                {task.title}
              </h2>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Description
            </label>
            {isEditing ? (
              <textarea
                value={editData.description || ''}
                onChange={(e) =>
                  setEditData({ ...editData, description: e.target.value })
                }
                className="input resize-none"
                rows={4}
              />
            ) : (
              <p className="text-slate-600 dark:text-slate-400">
                {task.description || 'No description'}
              </p>
            )}
          </div>

          {/* Urgency and Due Date */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Urgency
              </label>
              {isEditing ? (
                <select
                  value={editData.urgency}
                  onChange={(e) =>
                    setEditData({ ...editData, urgency: e.target.value })
                  }
                  className="input"
                >
                  {Object.entries(URGENCY_LEVELS).map(([key, value]) => (
                    <option key={key} value={key}>
                      {value.label}
                    </option>
                  ))}
                </select>
              ) : (
                <div className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: urgency.color }}
                  />
                  <span className="font-medium text-slate-900 dark:text-white">
                    {urgency.label}
                  </span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Due Date
              </label>
              {isEditing ? (
                <input
                  type="datetime-local"
                  value={
                    editData.dueDate
                      ? new Date(editData.dueDate).toISOString().slice(0, 16)
                      : ''
                  }
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      dueDate: e.target.value
                        ? new Date(e.target.value).getTime()
                        : null,
                    })
                  }
                  className="input"
                />
              ) : (
                <p className="text-slate-600 dark:text-slate-400">
                  {task.dueDate
                    ? format(new Date(task.dueDate), 'MMM d, yyyy h:mm a')
                    : 'No due date'}
                </p>
              )}
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Tags
            </label>
            {isEditing ? (
              <div className="flex flex-wrap gap-2">
                {PREDEFINED_TAGS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      const tagIds = editData.tags.map((t: any) => t.id);
                      // This is simplified - in a real app, you'd need to handle tag IDs properly
                    }}
                    className="px-3 py-1 rounded-full text-sm font-medium bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {task.tags.map((tag: any) => (
                  <span
                    key={tag.id}
                    className="inline-block px-3 py-1 text-sm font-medium rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300"
                  >
                    {tag.name}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Completion Status */}
          <div className="flex items-center gap-2 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg">
            <input
              type="checkbox"
              id="completed"
              checked={isEditing ? editData.completed : task.completed}
              onChange={(e) => {
                if (isEditing) {
                  setEditData({ ...editData, completed: e.target.checked });
                }
              }}
              disabled={!isEditing}
              className="w-4 h-4 rounded"
            />
            <label
              htmlFor="completed"
              className="text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Mark as completed
            </label>
          </div>

          {/* Attachments */}
          <FileAttachment
            attachments={task.attachments || []}
            onUpload={handleUploadAttachment}
            onDelete={handleDeleteAttachment}
            onShare={handleShareAttachment}
          />
        </div>
      </main>
    </div>
  );
}
