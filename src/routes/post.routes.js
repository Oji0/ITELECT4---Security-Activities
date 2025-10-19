import { Router } from 'express';
import * as postController from '../controllers/post.controller.js';
import { validatePost } from '../middlewares/validator.middleware.js';
import { createCommentForPost, getCommentsByPostId } from '../controllers/comment.controller.js';
import { validateComment } from '../middlewares/validator.middleware.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = Router();

router.patch('/:id', postController.patchPost);

router.get('/', postController.getAllPosts);
router.get('/:id', postController.getPostById);

router.get('/:postId/comments', getCommentsByPostId);
router.post('/:postId/comments', validateComment, createCommentForPost);

router.post('/', authMiddleware, validatePost, postController.createPost);
router.put('/:id', authMiddleware, validatePost, postController.updatePost);
router.delete('/:id', authMiddleware, postController.deletePost);

export default router;