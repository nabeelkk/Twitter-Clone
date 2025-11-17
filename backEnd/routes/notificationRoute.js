import express from 'express';
import { protectedRoute } from '../middlewares/protectedRoute.js';
import { getNotifications, deleteNotifications, deleteNotification } from '../controllers/notificationControllers.js';

const router = express.Router();

router.get('/', protectedRoute, getNotifications);
router.delete('/delete', protectedRoute, deleteNotifications);
router.delete('/delete/:id', protectedRoute, deleteNotification);

export default router;