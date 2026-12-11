import pool from '../config/db.js';

export const log = (req, res) => {
    res.render('log');
};


export const login = async (req, res) => {
    try {
        const { reg } = req.body;

        // Validate input first
        if (!reg || !reg.trim()) {
            return res.status(400).json({
                message: 'Please fill all fields'
            });
        }

        // Find user
        const result = await pool.query(
            'SELECT * FROM users WHERE reg = $1',
            [reg.trim()]
        );

        const user = result.rows[0];

        // Check if user exists
        if (!user) {
            return res.status(401).json({
                message: 'Invalid registration number'
            });
        }

        // Store user information in session
        req.session.userId = user.id;

        req.session.user = {
            id: user.id,
            reg: user.reg
        };

        // Save session before redirecting
        req.session.save((err) => {
            if (err) {
                console.error('Session save error:', err);

                return res.status(500).send(
                    'Could not save session'
                );
            }

            return res.redirect('/');
        });

    } catch (error) {
        console.error('LOGIN ERROR:', error);

        return res.status(500).send('Server error');
    }
};
