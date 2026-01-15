import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'company_db',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD,
});

async function testConnection() {
    try {
        console.log('Testing database connection...');
        console.log(`Host: ${process.env.DB_HOST}`);
        console.log(`Database: ${process.env.DB_NAME}`);
        console.log(`User: ${process.env.DB_USER}`);

        const result = await pool.query('SELECT NOW()');
        console.log('✅ Database connection successful!');
        console.log('Current time from database:', result.rows[0]);

        const tables = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema='public'
    `);
        console.log('\n✅ Tables in database:');
        tables.rows.forEach(row => console.log(`  - ${row.table_name}`));

        await pool.end();
        process.exit(0);
    } catch (error) {
        console.error('❌ Database connection failed:');
        console.error(error);
        process.exit(1);
    }
}

testConnection();
