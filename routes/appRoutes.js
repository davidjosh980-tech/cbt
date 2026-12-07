import express from 'express';
import { home, nextQuestion, prevQuestion, submitQuiz } from "../controllers/appControllers.js";
import { nextQuestionPhy, phy, prevQuestionPhy, submitQuizPhy } from "../controllers/phyControllers.js";
import { isAuthenticated } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', isAuthenticated, home);
router.post('/next', nextQuestion);
router.post('/prev', prevQuestion);
router.post('/submit', submitQuiz);

router.get('/phy', isAuthenticated, phy);
router.post('/nextPhy', nextQuestionPhy);
router.post('/prevPhy', prevQuestionPhy);
router.post('/submitPhy', submitQuizPhy);


export default router;