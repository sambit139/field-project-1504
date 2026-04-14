import express from 'express';
import { getAdminDashboardData } from '../controllers/adminController.js';
import { protectAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/dashboard', protectAdmin, getAdminDashboardData);

export default router;
