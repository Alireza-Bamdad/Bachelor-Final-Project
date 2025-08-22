//authRoutes.js
import express from 'express';
import {
  login,
  forgotPassword,
  registerOtpCheck,
  registerOtpComplete,
  verifyOtp,
  updatePassword,
  registerOtpBegin,
  getProfile,
  updateProfile,
  logout,
  refreshToken
} from '../controllers/authController.js';

import { authenticate } from '../middleware/authenticate.js';

const router = express.Router();

//OTP & Auth
router.post('/register-otp-begin', registerOtpBegin);
router.post('/register-otp-check', registerOtpCheck);
router.post('/register-otp-complete', registerOtpComplete);
router.post('/login', login);

//Password recovery
router.post('/forgot-password', forgotPassword);
router.post('/verify-otp', verifyOtp);
router.post('/update-password', updatePassword);

// router.get('/profile', authenticate, getProfile);
// router.put('/update-Profile', authenticate, updateProfile);
// router.get('/Profile', authenticate, getProfile);


router.post('/refresh-token', refreshToken);
router.post('/logout', logout);




export default router;
