import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();  

import { verifyToken } from '../utils/tokenService.js';

export const authenticate = (req, res, next) => {
  const token = req.signedCookies.accessToken;
  if (!token) return res.status(401).json({ message: 'وارد نشده‌اید' });

  try {
    const user = verifyToken(token, process.env.ACCESS_TOKEN_SECRET_KEY);
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'توکن منقضی یا نامعتبر است' });
  }
};

