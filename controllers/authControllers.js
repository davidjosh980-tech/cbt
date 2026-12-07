import pool from '../config/db.js';

export const log = (req, res) => {
    res.render('log');
};

export const login = async (req, res) => {
    try {
        const { reg } = req.body;
        const result = await pool.query('SELECT * FROM users WHERE reg = $1', [reg]);
        const user = result.rows[0];

        if (!reg) {
            return res.status(400).json({
                message: 'Please fill all fields'
            });
        } 
        else if (result.rows.length === 0) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        } else {
            req.session.userId = user.id;

            req.session.user = {
                id: user.id,
                reg: user.reg
            };

            req.session.save((err) => {
                if (err) {
                    console.error('Session save error:', err);
                    return res.status(500).send('Could not save session');
                }

                return res.redirect('/');
            });
        }
    } catch (error) {
        console.log(error);
        res.status(500).send("Server error");
    }
};