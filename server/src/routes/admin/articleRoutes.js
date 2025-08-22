// routes/admin/articleRoutes.js
import express from 'express';
import { authenticate } from '../../middleware/authenticate.js';
import { checkRole } from '../../middleware/checkRole.js';
import { createArticle, updateArticle, deleteArticle, getAllArticles, getArticleById } from '../../controllers/admin/articleController.js';
import {upload} from '../../middleware/upload.js';

const router = express.Router();

router.post('/create-article', authenticate, checkRole('admin'), upload.array('images', 10), createArticle);

router.put('/update-article/:id', authenticate, checkRole('admin'), upload.array('images', 10), updateArticle);

router.delete('/delete-article/:id', authenticate, checkRole('admin'), deleteArticle);

router.get('/articles', authenticate, checkRole('admin'), getAllArticles);

router.get('/article/:id', authenticate, checkRole('admin'), getArticleById);

export default router;
