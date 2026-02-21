/**
 * reset-admin.js — รันครั้งเดียวเพื่อสร้าง / reset admin account
 * ใช้:  node reset-admin.js
 */
require('dotenv').config();
const db = require('./config/db');
const bcrypt = require('bcryptjs');

const ADMIN_EMAIL = 'admin@sittithong.com';
const ADMIN_PASSWORD = 'admin1234';
const ADMIN_NAME = 'Admin';

(async () => {
    try {
        const hash = await bcrypt.hash(ADMIN_PASSWORD, 10);
        const [rows] = await db.query('SELECT id FROM users WHERE email = ?', [ADMIN_EMAIL]);

        if (rows.length > 0) {
            // อัปเดต password ของ admin เดิม
            await db.query('UPDATE users SET password = ?, role = ? WHERE email = ?', [hash, 'admin', ADMIN_EMAIL]);
            console.log(`✅ Reset password สำเร็จ!`);
        } else {
            // สร้าง admin ใหม่
            await db.query(
                'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
                [ADMIN_NAME, ADMIN_EMAIL, hash, 'admin']
            );
            console.log(`✅ สร้าง admin ใหม่สำเร็จ!`);
        }

        console.log(`\n📧 Email   : ${ADMIN_EMAIL}`);
        console.log(`🔑 Password: ${ADMIN_PASSWORD}`);
        console.log(`\n⚠️  เปลี่ยน password ทันทีหลัง login!`);
        process.exit(0);
    } catch (err) {
        console.error('❌ Error:', err.message);
        process.exit(1);
    }
})();
