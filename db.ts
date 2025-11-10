import { openDB, DBSchema, IDBPDatabase } from 'idb';

interface TaskDB extends DBSchema {
  tasks: {
    key: string;
    value: {
      id: string;
      title: string;
      description?: string;
      urgency: 'green' | 'yellow' | 'orange';
      dueDate?: number;
      completed: boolean;
      tags: any[];
      attachments: any[];
      createdAt: number;
      updatedAt: number;
      synced: boolean;
    };
    indexes: { 'by-urgency': string; 'by-date': number };
  };
  tags: {
    key: string;
    value: {
      id: string;
      name: string;
      color: string;
      createdAt: number;
    };
  };
  attachments: {
    key: string;
    value: {
      id: string;
      taskId: string;
      fileName: string;
      fileType: string;
      fileSize: number;
      fileData: string;
      createdAt: number;
    };
    indexes: { 'by-task': string };
  };
  syncQueue: {
    key: string;
    value: {
      id: string;
      action: 'create' | 'update' | 'delete';
      type: 'task' | 'tag' | 'attachment';
      data: any;
      timestamp: number;
    };
  };
}

let db: IDBPDatabase<TaskDB> | null = null;

export async function initDB() {
  if (db) return db;

  db = await openDB<TaskDB>('admin-doctor-pwa', 1, {
    upgrade(db) {
      // Tasks store
      if (!db.objectStoreNames.contains('tasks')) {
        const taskStore = db.createObjectStore('tasks', { keyPath: 'id' });
        taskStore.createIndex('by-urgency', 'urgency');
        taskStore.createIndex('by-date', 'dueDate');
      }

      // Tags store
      if (!db.objectStoreNames.contains('tags')) {
        db.createObjectStore('tags', { keyPath: 'id' });
      }

      // Attachments store
      if (!db.objectStoreNames.contains('attachments')) {
        const attachStore = db.createObjectStore('attachments', {
          keyPath: 'id',
        });
        attachStore.createIndex('by-task', 'taskId');
      }

      // Sync queue
      if (!db.objectStoreNames.contains('syncQueue')) {
        db.createObjectStore('syncQueue', { keyPath: 'id' });
      }
    },
  });

  return db;
}

export async function getDB() {
  if (!db) {
    await initDB();
  }
  return db!;
}

// Tasks
export const tasksDB = {
  async getAll() {
    const db = await getDB();
    return db.getAll('tasks');
  },

  async getOne(id: string) {
    const db = await getDB();
    return db.get('tasks', id);
  },

  async create(task: any) {
    const db = await getDB();
    await db.add('tasks', { ...task, synced: false });
    
    // Add to sync queue
    await syncQueueDB.add({
      action: 'create',
      type: 'task',
      data: task,
    });
  },

  async update(id: string, updates: any) {
    const db = await getDB();
    const task = await db.get('tasks', id);
    if (task) {
      await db.put('tasks', { ...task, ...updates, synced: false });
      
      // Add to sync queue
      await syncQueueDB.add({
        action: 'update',
        type: 'task',
        data: { id, ...updates },
      });
    }
  },

  async delete(id: string) {
    const db = await getDB();
    await db.delete('tasks', id);
    
    // Add to sync queue
    await syncQueueDB.add({
      action: 'delete',
      type: 'task',
      data: { id },
    });
  },

  async getByUrgency(urgency: string) {
    const db = await getDB();
    return db.getAllFromIndex('tasks', 'by-urgency', urgency);
  },

  async getByDateRange(startDate: number, endDate: number) {
    const db = await getDB();
    const allTasks = await db.getAll('tasks');
    return allTasks.filter(
      (t) => t.dueDate && t.dueDate >= startDate && t.dueDate <= endDate
    );
  },
};

// Tags
export const tagsDB = {
  async getAll() {
    const db = await getDB();
    return db.getAll('tags');
  },

  async create(tag: any) {
    const db = await getDB();
    await db.add('tags', tag);
    
    // Add to sync queue
    await syncQueueDB.add({
      action: 'create',
      type: 'tag',
      data: tag,
    });
  },

  async delete(id: string) {
    const db = await getDB();
    await db.delete('tags', id);
    
    // Add to sync queue
    await syncQueueDB.add({
      action: 'delete',
      type: 'tag',
      data: { id },
    });
  },
};

// Attachments
export const attachmentsDB = {
  async getByTaskId(taskId: string) {
    const db = await getDB();
    return db.getAllFromIndex('attachments', 'by-task', taskId);
  },

  async create(attachment: any) {
    const db = await getDB();
    await db.add('attachments', attachment);
    
    // Add to sync queue
    await syncQueueDB.add({
      action: 'create',
      type: 'attachment',
      data: attachment,
    });
  },

  async delete(id: string) {
    const db = await getDB();
    await db.delete('attachments', id);
    
    // Add to sync queue
    await syncQueueDB.add({
      action: 'delete',
      type: 'attachment',
      data: { id },
    });
  },
};

// Sync Queue
export const syncQueueDB = {
  async add(item: Omit<TaskDB['syncQueue']['value'], 'id' | 'timestamp'>) {
    const db = await getDB();
    const id = `sync_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    await db.add('syncQueue', {
      ...item,
      id,
      timestamp: Date.now(),
    });
  },

  async getAll() {
    const db = await getDB();
    return db.getAll('syncQueue');
  },

  async delete(id: string) {
    const db = await getDB();
    await db.delete('syncQueue', id);
  },

  async clear() {
    const db = await getDB();
    await db.clear('syncQueue');
  },
};
