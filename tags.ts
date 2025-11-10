import { Router, Response } from 'express';
import { eq } from 'drizzle-orm';
import { db } from '../db';
import { tags } from '../db/schema';
import { generateTagId } from '../utils/auth';
import { AuthRequest, authMiddleware } from '../middleware/auth';

const router = Router();

// Get all tags for user
router.get('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const userTags = await db
      .select()
      .from(tags)
      .where(eq(tags.userId, req.userId!));

    res.json(userTags);
  } catch (error) {
    console.error('Get tags error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create tag
router.post('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { name, color } = req.body;

    if (!name || !color) {
      return res.status(400).json({ error: 'Name and color are required' });
    }

    const tagId = generateTagId();
    const now = Date.now();

    await db.insert(tags).values({
      id: tagId,
      userId: req.userId!,
      name,
      color,
      createdAt: now,
    });

    res.status(201).json({ id: tagId, name, color });
  } catch (error) {
    console.error('Create tag error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update tag
router.put('/:id', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { name, color } = req.body;

    const tagList = await db
      .select()
      .from(tags)
      .where(eq(tags.id, req.params.id));

    if (tagList.length === 0 || tagList[0].userId !== req.userId!) {
      return res.status(404).json({ error: 'Tag not found' });
    }

    await db
      .update(tags)
      .set({
        name: name || tagList[0].name,
        color: color || tagList[0].color,
      })
      .where(eq(tags.id, req.params.id));

    res.json({ message: 'Tag updated' });
  } catch (error) {
    console.error('Update tag error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete tag
router.delete(
  '/:id',
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    try {
      const tagList = await db
        .select()
        .from(tags)
        .where(eq(tags.id, req.params.id));

      if (tagList.length === 0 || tagList[0].userId !== req.userId!) {
        return res.status(404).json({ error: 'Tag not found' });
      }

      await db.delete(tags).where(eq(tags.id, req.params.id));

      res.json({ message: 'Tag deleted' });
    } catch (error) {
      console.error('Delete tag error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

export default router;
