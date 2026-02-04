const mysql = require('mysql2');
require('dotenv').config();

// สร้าง Connection Pool (ดีกว่า Connection ธรรมดา เพราะรองรับคนเข้าเยอะๆ ได้)
const db = mysql.createPool({
    host: process.env.DB_HOST, // localhost
    user: process.env.DB_USER, // root
    password: process.env.DB_PASS, // (ว่าง)
    database: process.env.DB_NAME, // home_DB
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// แปลงเป็น Promise ให้ใช้ async/await ได้ง่ายๆ
const promiseDb = db.promise();

module.exports = promiseDb;