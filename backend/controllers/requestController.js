const db = require('../config/db');

// ==================== ดึงคำขอบริการทั้งหมด ====================
exports.getAllRequests = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT * FROM service_requests 
            ORDER BY created_at DESC
        `);
        res.json({ status: 'success', data: rows });
    } catch (error) {
        console.error('Error fetching requests:', error);
        res.status(500).json({ message: 'เกิดข้อผิดพลาดในการดึงข้อมูล' });
    }
};

// ==================== ดึงคำขอตาม ID ====================
exports.getRequestById = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM service_requests WHERE id = ?', [req.params.id]);
        if (rows.length === 0) {
            return res.status(404).json({ message: 'ไม่พบคำขอที่ต้องการ' });
        }
        res.json({ status: 'success', data: rows[0] });
    } catch (error) {
        console.error('Error fetching request:', error);
        res.status(500).json({ message: 'เกิดข้อผิดพลาด' });
    }
};

// ==================== สร้างคำขอใหม่ (จาก Public Form) ====================
exports.createRequest = async (req, res) => {
    const { name, phone, line_id, email, address, project, zone, service_type, request_type, description } = req.body;

    try {
        const [result] = await db.query(
            `INSERT INTO service_requests (name, phone, line_id, email, address, project, zone, service_type, request_type, description, status) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`,
            [name, phone, line_id, email, address, project, zone, service_type, request_type, description]
        );
        res.status(201).json({ status: 'success', message: 'ส่งคำขอสำเร็จ', id: result.insertId });
    } catch (error) {
        console.error('Error creating request:', error);
        res.status(500).json({ message: 'เกิดข้อผิดพลาดในการส่งข้อมูล' });
    }
};

// ==================== อัปเดตสถานะคำขอ (Admin) ====================
exports.updateRequestStatus = async (req, res) => {
    const { status, admin_note } = req.body;

    try {
        await db.query(
            'UPDATE service_requests SET status = ?, admin_note = ? WHERE id = ?',
            [status, admin_note, req.params.id]
        );
        res.json({ status: 'success', message: 'อัปเดตสถานะสำเร็จ' });
    } catch (error) {
        console.error('Error updating request:', error);
        res.status(500).json({ message: 'เกิดข้อผิดพลาด' });
    }
};

// ==================== ลบคำขอ (Admin) ====================
exports.deleteRequest = async (req, res) => {
    try {
        await db.query('DELETE FROM service_requests WHERE id = ?', [req.params.id]);
        res.json({ status: 'success', message: 'ลบคำขอสำเร็จ' });
    } catch (error) {
        console.error('Error deleting request:', error);
        res.status(500).json({ message: 'เกิดข้อผิดพลาด' });
    }
};
