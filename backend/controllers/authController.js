const db = require('../config/db'); // เรียกใช้ตัวเชื่อม DB จากข้อ 1

// ฟังก์ชัน Login
exports.login = async (req, res) => {
    const { email, password } = req.body;
 
    try {
        // 1. ค้นหา User จาก Email
        const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);

        if (rows.length === 0) {
            return res.status(404).json({ message: 'ไม่พบอีเมลนี้ในระบบ' });
        }

        const user = rows[0];

        // 2. เช็ค Password (แบบง่าย - ถ้าใช้ Bcrypt ค่อยมาแก้ตรงนี้)
        if (password !== user.password) {
            return res.status(401).json({ message: 'รหัสผ่านไม่ถูกต้อง' });
        }

        // 3. ถ้าถูกหมด ส่ง Role กลับไป
        res.json({
            status: 'success',
            message: 'เข้าสู่ระบบสำเร็จ',
            role: user.role,       // ส่ง admin หรือ user
            user: { 
                id: user.id, 
                email: user.email 
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'เกิดข้อผิดพลาดที่server1' });
    }
};