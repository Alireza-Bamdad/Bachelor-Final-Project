import jwt from 'jsonwebtoken';

export const generateToken = (payload, expiresIn, secret) => {
  return jwt.sign(payload, secret, { expiresIn });
};

export const verifyToken = (token, secret) => {
  return jwt.verify(token, secret);
};
