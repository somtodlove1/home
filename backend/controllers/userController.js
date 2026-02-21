const db = require('../config/db');

// ==================== ดึง User ทั้งหมด ====================
exports.getAllUsers = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC');
        res.json({ status: 'success', data: rows });
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ message: 'เกิดข้อผิดพลาดในการดึงข้อมูลผู้ใช้' });
    }
};

// ==================== ดึง User ตาม ID ====================
exports.getUserById = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT id, name, email, role, created_at FROM users WHERE id = ?', [req.params.id]);
        if (rows.length === 0) {
            return res.status(404).json({ message: 'ไม่พบผู้ใช้' });
        }
        res.json({ status: 'success', data: rows[0] });
    } catch (error) {
        console.error('Error fetching user:', error);
        res.status(500).json({ message: 'เกิดข้อผิดพลาด' });
    }
};

// ==================== อัปเดต Role ====================
exports.updateUserRole = async (req, res) => {
    const { role } = req.body;

    if (!['admin', 'user', 'teacher', 'student'].includes(role)) {
        return res.status(400).json({ message: 'Role ไม่ถูกต้อง' });
    }

    try {
        await db.query('UPDATE users SET role = ? WHERE id = ?', [role, req.params.id]);
        res.json({ status: 'success', message: 'อัปเดต Role สำเร็จ' });
    } catch (error) {
        console.error('Error updating role:', error);
        res.status(500).json({ message: 'เกิดข้อผิดพลาด' });
    }
};

// ==================== ลบ User ====================
exports.deleteUser = async (req, res) => {
    try {
        await db.query('DELETE FROM users WHERE id = ?', [req.params.id]);
        res.json({ status: 'success', message: 'ลบผู้ใช้สำเร็จ' });
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({ message: 'เกิดข้อผิดพลาด' });
    }
};

// ==================== สถิติ สำหรับ Dashboard ====================
exports.getDashboardStats = async (req, res) => {
    try {
        const [usersCount] = await db.query('SELECT COUNT(*) as count FROM users');

        let requestsCount = [{ count: 0 }];
        let pendingCount = [{ count: 0 }];
        try {
            [requestsCount] = await db.query('SELECT COUNT(*) as count FROM service_requests');
            [pendingCount] = await db.query("SELECT COUNT(*) as count FROM service_requests WHERE status = 'pending'");
        } catch (e) {
            // table might not exist yet
        }

        res.json({
            status: 'success',
            data: {
                totalUsers: usersCount[0].count,
                totalRequests: requestsCount[0].count,
                pendingRequests: pendingCount[0].count,
            }
        });
    } catch (error) {
        console.error('Error fetching stats:', error);
        res.status(500).json({ message: 'เกิดข้อผิดพลาด' });
    }
};
