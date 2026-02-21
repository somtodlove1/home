const db = require('../config/db');
const bcrypt = require('bcryptjs');
const https = require('https');

exports.login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'กรุณากรอกอีเมลและรหัสผ่าน' });
    }

    try {
        // 1. ค้นหา User จาก Email
        const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);

        if (rows.length === 0) {
            return res.status(404).json({ message: 'ไม่พบอีเมลนี้ในระบบ' });
        }

        const user = rows[0];

        // 2. เช็ค Password — รองรับทั้ง bcrypt hash และ plain text (legacy)
        const isBcryptHash = user.password && user.password.startsWith('$2');
        let isMatch = false;

        if (isBcryptHash) {
            // Password ที่ hash แล้ว
            isMatch = await bcrypt.compare(password, user.password);
        } else {
            // Plain text fallback สำหรับ user เก่า
            isMatch = (password === user.password);
            if (isMatch) {
                // Auto-upgrade: เปลี่ยน plain text เป็น bcrypt อัตโนมัติ
                const newHash = await bcrypt.hash(password, 10);
                await db.query('UPDATE users SET password = ? WHERE id = ?', [newHash, user.id]);
                console.log(`[Auth] Auto-upgraded password for user: ${email}`);
            }
        }

        if (!isMatch) {
            return res.status(401).json({ message: 'รหัสผ่านไม่ถูกต้อง' });
        }

        // 3. ส่งข้อมูล user กลับไป
        res.json({
            status: 'success',
            message: 'เข้าสู่ระบบสำเร็จ',
            role: user.role,
            user: { id: user.id, email: user.email, name: user.name }
        });

    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ message: 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ' });
    }
};

exports.register = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        // 1. เช็คซ้ำ
        const [rows] = await db.query('SELECT email FROM users WHERE email = ?', [email]);
        if (rows.length > 0) {
            return res.status(400).json({ message: 'มีอีเมลนี้ในระบบแล้ว' });
        }

        // 2. Hash Password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 3. Insert
        await db.query(
            'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
            [name, email, hashedPassword, 'user'] // ปกติสมัครใหม่เป็น user
        );

        res.status(201).json({ message: 'สมัครสมาชิกสำเร็จ' });

    } catch (error) {
        console.error('Register Error:', error);
        res.status(500).json({ message: 'เกิดข้อผิดพลาดในการสมัครสมาชิก' });
    }
};

// ==================== Google Login ====================
exports.googleLogin = async (req, res) => {
    const { credential } = req.body;

    if (!credential) {
        return res.status(400).json({ message: 'ไม่พบ Google credential' });
    }

    try {
        // ยืนยัน token กับ Google
        const googleRes = await fetch(
            `https://oauth2.googleapis.com/tokeninfo?id_token=${credential}`
        );
        const payload = await googleRes.json();

        if (payload.error) {
            return res.status(401).json({ message: 'Google token ไม่ถูกต้อง' });
        }

        const { email, name, sub: googleId } = payload;

        // ค้นหา User จาก Email
        let [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);

        let user;
        if (rows.length === 0) {
            // สร้าง User ใหม่ถ้ายังไม่มี (password เป็น null เพราะ login ผ่าน Google)
            const fakeHash = await bcrypt.hash(googleId + Date.now(), 10);
            const [result] = await db.query(
                'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
                [name || email.split('@')[0], email, fakeHash, 'user']
            );
            user = { id: result.insertId, email, name, role: 'user' };
        } else {
            user = rows[0];
        }

        res.json({
            status: 'success',
            message: 'เข้าสู่ระบบด้วย Google สำเร็จ',
            role: user.role,
            user: { id: user.id, email: user.email, name: user.name }
        });

    } catch (error) {
        console.error('Google Login Error:', error);
        res.status(500).json({ message: 'เกิดข้อผิดพลาดในการเข้าสู่ระบบด้วย Google' });
    }
};