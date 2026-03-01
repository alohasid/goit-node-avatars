import express from 'express';
import {
    register,
    login,
    logout,
    current, updateAvatar,
} from '../controllers/auth.js';
import validateBody from '../helpers/validateBody.js';
import { registerSchema, loginSchema } from '../schemas/authSchema.js';
import authMiddleware from '../helpers/authMiddleware.js';
import upload from '../helpers/multer.js';
const router = express.Router();

router.post('/register', validateBody(registerSchema), register);
router.post('/login', validateBody(loginSchema), login);
router.post('/logout', authMiddleware, logout);
router.get('/current', authMiddleware, current);
router.patch('/avatars', authMiddleware, upload, updateAvatar);
export default router;