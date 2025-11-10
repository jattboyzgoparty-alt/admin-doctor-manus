import { Router, Response } from 'express';
import { eq, and } from 'drizzle-orm';
import { db } from '../db';
import { tasks, taskTags, tags, attachments } from '../db/schema';
import {
  generateTaskId,
  generateTagId,
  generateAttachmentId,
} from '../utils/auth';
import { AuthRequest, authMiddleware } from '../middleware/auth';

const router = Router();

// Get all tasks for user
router.get('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const userTasks = await db
      .select()
      .from(tasks)
      .where(eq(tasks.userId, req.userId!));

    // Get tags for each task
    const tasksWithTags = await Promise.all(
      userTasks.map(async (task) => {
        const taskTagsList = await db
          .select({
            id: tags.id,
            name: tags.name,
            color: tags.color,
          })
          .from(taskTags)
          .innerJoin(tags, eq(taskTags.tagId, tags.id))
          .where(eq(taskTags.taskId, task.id));

        return {
          ...task,
          tags: taskTagsList,
        };
      })
    );

    res.json(tasksWithTags);
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get single task
router.get('/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const taskList = await db
      .select()
      .from(tasks)
      .where(
        and(eq(tasks.id, req.params.id), eq(tasks.userId, req.userId!))
      );

    if (taskList.length === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const task = taskList[0];

    // Get tags
    const taskTagsList = await db
      .select({
        id: tags.id,
        name: tags.name,
        color: tags.color,
      })
      .from(taskTags)
      .innerJoin(tags, eq(taskTags.tagId, tags.id))
      .where(eq(taskTags.taskId, task.id));

    // Get attachments
    const attachmentsList = await db
      .select()
      .from(attachments)
      .where(eq(attachments.taskId, task.id));

    res.json({
      ...task,
      tags: taskTagsList,
      attachments: attachmentsList,
    });
  } catch (error) {
    console.error('Get task error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create task
router.post('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, urgency, dueDate, tagIds } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }

    const taskId = generateTaskId();
    const now = Date.now();

    await db.insert(tasks).values({
      id: taskId,
      userId: req.userId!,
      title,
      description: description || null,
      urgency: urgency || 'green',
      dueDate: dueDate || null,
      createdAt: now,
      updatedAt: now,
      completed: 0,
    });

    // Add tags if provided
    if (tagIds && Array.isArray(tagIds)) {
      for (const tagId of tagIds) {
        await db.insert(taskTags).values({
          taskId,
          tagId,
        });
      }
    }

    res.status(201).json({ id: taskId, message: 'Task created' });
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update task
router.put('/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { title, description, urgency, dueDate, completed, tagIds } =
      req.body;

    const taskList = await db
      .select()
      .from(tasks)
      .where(
        and(eq(tasks.id, req.params.id), eq(tasks.userId, req.userId!))
      );

    if (taskList.length === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    const now = Date.now();

    await db
      .update(tasks)
      .set({
        title: title || taskList[0].title,
        description: description !== undefined ? description : taskList[0].description,
        urgency: urgency || taskList[0].urgency,
        dueDate: dueDate !== undefined ? dueDate : taskList[0].dueDate,
        completed: completed !== undefined ? (completed ? 1 : 0) : taskList[0].completed,
        updatedAt: now,
      })
      .where(eq(tasks.id, req.params.id));

    // Update tags if provided
    if (tagIds && Array.isArray(tagIds)) {
      // Remove existing tags
      await db.delete(taskTags).where(eq(taskTags.taskId, req.params.id));

      // Add new tags
      for (const tagId of tagIds) {
        await db.insert(taskTags).values({
          taskId: req.params.id,
          tagId,
        });
      }
    }

    res.json({ message: 'Task updated' });
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete task
router.delete(
  '/:id',
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      const taskList = await db
        .select()
        .from(tasks)
        .where(
          and(eq(tasks.id, req.params.id), eq(tasks.userId, req.userId!))
        );

      if (taskList.length === 0) {
        return res.status(404).json({ error: 'Task not found' });
      }

      await db.delete(tasks).where(eq(tasks.id, req.params.id));

      res.json({ message: 'Task deleted' });
    } catch (error) {
      console.error('Delete task error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

export default router;
