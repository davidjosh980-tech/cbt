import express from 'express';
import { login, log } from "../controllers/authControllers.js";

const router = express.Router();

router.post('/login', login);
router.get('/login', log);

export default router;
