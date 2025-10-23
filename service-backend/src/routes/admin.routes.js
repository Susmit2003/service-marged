import express from 'express';
const router = express.Router();
import {
    getPendingProviders,
    getApprovedProviders,
    approveProvider,
    deleteUser,
} from '../controllers/admin.controller.js';
import { protect, admin } from '../middleware/auth.middleware.js';

router.use(protect, admin);

router.route('/providers/pending').get(getPendingProviders);
router.route('/providers/approved').get(getApprovedProviders);
router.route('/providers/:id/approve').patch(approveProvider);
router.route('/users/:id').delete(deleteUser); // General delete user route

export default router;