import { Router } from 'express';
import * as commentController from '../controllers/comment.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { validateComment } from '../middlewares/validator.middleware.js';

const router = Router();
router.use(authMiddleware);

router.get('/', commentController.getAllComments);

router.get('/posts/:postId/comments', commentController.getCommentsByPostId);

router.post('/posts/:postId/comments', validateComment, commentController.createCommentForPost);

router.post('/', validateComment, commentController.createComment);

export default router;
