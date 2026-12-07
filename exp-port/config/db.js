import dotenv from 'dotenv';
import pg from 'pg';
import { Pool } from 'pg';

dotenv.config();
const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    port: process.env.DB_USER,
    port: process.env.DB_PASSWORD,
    port: process.env.DB_NAME
});

module.exports = pool;