import express from 'express';
import {login,refreshAuth, myProfile, logout } from '../controllers/auth.controller.js';
import jwtAuthMiddelWare from '../middlewares/auth.middleware.js';

const router = express.Router();


router.post('/login',login);
router.post('/refresh',refreshAuth);
router.get('/profile',jwtAuthMiddelWare,myProfile);
router.post('/logout',jwtAuthMiddelWare,logout);

export default router;