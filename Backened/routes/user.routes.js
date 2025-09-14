import express from 'express';
import {getMyProfile, login,logout,register} from '../controllers/user.controller.js';

const router = express.Router();
router.post('/register',register);
router.post('/login', login);
router.post('/logout', logout);
router.get('/me',getMyProfile);

export default router;