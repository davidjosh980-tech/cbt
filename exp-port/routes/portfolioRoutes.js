import express from 'express';
import { home, about, services, admin } from '../controllers/portCont.js';
import upload from '../middleware/upload.js';

const router = express.Router();

const uploads = [];

router.get('/', home);

router.get('/about', about);

router.get('/services', (req, res) => {
    services(req, res, uploads);
});

router.get('/admin', admin);

router.post('/admin/uploads', upload.single('image'), (req, res) => {
    const project = {
        title: req.body.title,
        link: req.body.link,
        image: `/uploads/${req.file.filename}`
    };

    uploads.push(project);

    console.log('PROJECT ADDED:', project);
    console.log('ALL PROJECTS:', uploads);

    res.redirect('/services');
});

export default router;