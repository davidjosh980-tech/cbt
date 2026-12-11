
import express from 'express';
import appRouter from './routes/appRoutes.js';
import authRouter from './routes/authRoutes.js';
import dotenv from 'dotenv';
import session from 'express-session';

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

// Trust Render's reverse proxy
app.set('trust proxy', 1);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');

app.use(express.static('public'));

app.use(
    '/vendor/fontawesome',
    express.static('node_modules/@fortawesome/fontawesome-free')
);

app.use(session({
    name: 'sid',
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax'
    }
}));

app.use('/', appRouter);
app.use('/auth', authRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
