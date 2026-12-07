import express from 'express';
import pool from '../config/db.js';

const app = express();

function saveAnswers(req) {
    const incoming = req.body.answers || {};

    const normalizedAnswers = Array.isArray(incoming)
        ? { [Number(req.body.currentIndex) + 1]: incoming[0] }
        : incoming;

    req.session.answers = {
        ...(req.session.answers || {}),
        ...normalizedAnswers
    };

    console.log('Incoming answers:', incoming);
    console.log('All saved answers:', req.session.answers);
}

export const phy = async (req, res) => {
    const result = await pool.query(`SELECT * FROM phy ORDER BY id`);
    res.render('phy', {
        user: req.session.user,
        questions: result.rows,
        currentIndex: 0,
        savedAnswers: req.session.answers || {}
    });
};

export const nextQuestionPhy = async (req, res) => {
    try {
        saveAnswers(req);

        const result = await pool.query(
            'SELECT * FROM phy ORDER BY id'
        );

        const questions = result.rows;
        const currentIndex = Math.min(
            Number(req.body.currentIndex) + 1,
            questions.length - 1
        );

        res.render('phy', {
            questions,
            currentIndex,
            user: req.session.user,
            savedAnswers: req.session.answers || {}
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Could not load next question');
    }
};

export const prevQuestionPhy = async (req, res) => {
    try {
        saveAnswers(req);

        const result = await pool.query(
            'SELECT * FROM phy ORDER BY id'
        );

        const questions = result.rows;
        const currentIndex = Math.max(
            Number(req.body.currentIndex) - 1,
            0
        );

        res.render('phy', {
            questions,
            currentIndex,
            user: req.session.user,
            savedAnswers: req.session.answers || {}
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Could not load previous question');
    }
};


export const submitQuizPhy = async (req, res) => {
    try {
        saveAnswers(req);

        const answers = req.session.answers || {};

        const result = await pool.query(
            'SELECT id, question, answer FROM phy ORDER BY id'
        );

        const questions = result.rows;
        let score = 0;

        const results = questions.map(q => {
            const selectedAnswer = answers[q.id] ?? null;

            const isCorrect =
                selectedAnswer !== null &&
                String(selectedAnswer).trim() ===
                String(q.answer).trim();

            if (isCorrect) score++;

            return {
                question: q.question,
                selectedAnswer,
                correctAnswer: q.answer,
                isCorrect
            };
        });
        return score;
    } catch (error) {
        console.error('Error submitting quiz:', error);
        res.status(500).send('Could not submit quiz');
    }
};