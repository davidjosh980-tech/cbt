import pool from './config/db.js';

async function testConnection() {
  try {
    const result = await pool.query(
      'SELECT NOW() AS current_time, current_database() AS database'
    );

    console.log('✅ Database connected successfully!');
    console.log('Database:', result.rows[0].database);
    console.log('Time:', result.rows[0].current_time);
  } catch (error) {
    console.error('❌ Database connection failed!');
    console.error(error.message);
  } finally {
    await pool.end();
  }
}

testConnection();