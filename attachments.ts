import { Router, Response } from 'express';
import { eq, and } from 'drizzle-orm';
import { db } from '../db';
import { attachments, tasks } from '../db/schema';
import { generateAttachmentId } from '../utils/auth';
import { AuthRequest, authMiddleware } from '../middleware/auth';

const router = Router();

// Upload attachment
router.post(
  '/:taskId',
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      const { fileName, fileType, fileData } = req.body;

      if (!fileName || !fileType || !fileData) {
        return res
          .status(400)
          .json({ error: 'Missing required fields' });
      }

      // Verify task ownership
      const taskList = await db
        .select()
        .from(tasks)
        .where(
          and(
            eq(tasks.id, req.params.taskId),
            eq(tasks.userId, req.userId!)
          )
        );

      if (taskList.length === 0) {
        return res.status(404).json({ error: 'Task not found' });
      }

      const attachmentId = generateAttachmentId();
      const now = Date.now();

      // Calculate file size from base64
      const fileSize = Math.ceil((fileData.length * 3) / 4);

      await db.insert(attachments).values({
        id: attachmentId,
        taskId: req.params.taskId,
        fileName,
        fileType,
        fileSize,
        fileData,
        createdAt: now,
      });

      res.status(201).json({
        id: attachmentId,
        fileName,
        fileType,
        fileSize,
      });
    } catch (error) {
      console.error('Upload attachment error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// Get attachment
router.get(
  '/:taskId/:attachmentId',
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      // Verify task ownership
      const taskList = await db
        .select()
        .from(tasks)
        .where(
          and(
            eq(tasks.id, req.params.taskId),
            eq(tasks.userId, req.userId!)
          )
        );

      if (taskList.length === 0) {
        return res.status(404).json({ error: 'Task not found' });
      }

      const attachmentList = await db
        .select()
        .from(attachments)
        .where(eq(attachments.id, req.params.attachmentId));

      if (attachmentList.length === 0) {
        return res.status(404).json({ error: 'Attachment not found' });
      }

      const attachment = attachmentList[0];

      res.json({
        id: attachment.id,
        fileName: attachment.fileName,
        fileType: attachment.fileType,
        fileSize: attachment.fileSize,
        fileData: attachment.fileData,
      });
    } catch (error) {
      console.error('Get attachment error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// Delete attachment
router.delete(
  '/:taskId/:attachmentId',
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      // Verify task ownership
      const taskList = await db
        .select()
        .from(tasks)
        .where(
          and(
            eq(tasks.id, req.params.taskId),
            eq(tasks.userId, req.userId!)
          )
        );

      if (taskList.length === 0) {
        return res.status(404).json({ error: 'Task not found' });
      }

      const attachmentList = await db
        .select()
        .from(attachments)
        .where(eq(attachments.id, req.params.attachmentId));

      if (attachmentList.length === 0) {
        return res.status(404).json({ error: 'Attachment not found' });
      }

      await db
        .delete(attachments)
        .where(eq(attachments.id, req.params.attachmentId));

      res.json({ message: 'Attachment deleted' });
    } catch (error) {
      console.error('Delete attachment error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

export default router;
