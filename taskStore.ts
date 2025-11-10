import { create } from 'zustand';

export interface Tag {
  id: string;
  name: string;
  color: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  urgency: 'green' | 'yellow' | 'orange';
  dueDate?: number;
  completed: boolean;
  tags: Tag[];
  attachments: any[];
  createdAt: number;
  updatedAt: number;
}

interface TaskStore {
  tasks: Task[];
  tags: Tag[];
  setTasks: (tasks: Task[]) => void;
  setTags: (tags: Tag[]) => void;
  addTask: (task: Task) => void;
  updateTask: (task: Task) => void;
  deleteTask: (taskId: string) => void;
  addTag: (tag: Tag) => void;
  deleteTag: (tagId: string) => void;
}

export const useTaskStore = create<TaskStore>((set) => ({
  tasks: [],
  tags: [],
  setTasks: (tasks) => set({ tasks }),
  setTags: (tags) => set({ tags }),
  addTask: (task) =>
    set((state) => ({
      tasks: [...state.tasks, task],
    })),
  updateTask: (task) =>
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === task.id ? task : t)),
    })),
  deleteTask: (taskId) =>
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== taskId),
    })),
  addTag: (tag) =>
    set((state) => ({
      tags: [...state.tags, tag],
    })),
  deleteTag: (tagId) =>
    set((state) => ({
      tags: state.tags.filter((t) => t.id !== tagId),
    })),
}));
