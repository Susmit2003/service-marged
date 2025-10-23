// backend/src/routes/user.routes.js
import express from 'express';
import {
    registerUser,
    loginUser,
    logoutUser,
    getUserProfile,
    updateUserProfile,
} from '../controllers/user.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { sendOTP, verifyOTP } from '../controllers/otp.controller.js';

const router = express.Router();

// Public routes
router.post('/register', registerUser);
router.post('/login', loginUser);

// POST /users/logout
router.post('/logout', logoutUser);

router.post('/send-otp', sendOTP);
router.post('/verify-otp', verifyOTP);


// Private routes (protected by the 'protect' middleware)
router.route('/profile')
    .get(protect, getUserProfile)
    .put(protect, updateUserProfile);

export default router;