const db = require('../config/db');

const TABLE = 'portfolio_items';

const ensureTable = async () => {
    await db.query(`CREATE TABLE IF NOT EXISTS ${TABLE} (
        id INT PRIMARY KEY AUTO_INCREMENT,
        title VARCHAR(255) NOT NULL,
        category VARCHAR(100) DEFAULT 'สร้างบ้านใหม่',
        location VARCHAR(100),
        year VARCHAR(10),
        image_url TEXT,
        description TEXT,
        is_active TINYINT DEFAULT 1,
        sort_order INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`);
};

exports.getAll = async (req, res) => {
    await ensureTable();
    try {
        const activeOnly = req.query.active === '1';
        const where = activeOnly ? 'WHERE is_active = 1' : '';
        const [rows] = await db.query(`SELECT * FROM ${TABLE} ${where} ORDER BY sort_order ASC, id DESC`);
        res.json({ status: 'success', data: rows });
    } catch (e) {
        res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: e.message });
    }
};

exports.create = async (req, res) => {
    await ensureTable();
    const { title, category, location, year, image_url, description, is_active, sort_order } = req.body;
    try {
        const [r] = await db.query(
            `INSERT INTO ${TABLE} (title, category, location, year, image_url, description, is_active, sort_order)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [title, category || 'สร้างบ้านใหม่', location, year, image_url, description, is_active ?? 1, sort_order || 0]
        );
        res.status(201).json({ status: 'success', message: 'เพิ่มผลงานสำเร็จ', id: r.insertId });
    } catch (e) {
        res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: e.message });
    }
};

exports.update = async (req, res) => {
    await ensureTable();
    const { title, category, location, year, image_url, description, is_active, sort_order } = req.body;
    try {
        await db.query(
            `UPDATE ${TABLE} SET title=?, category=?, location=?, year=?, image_url=?, description=?, is_active=?, sort_order=? WHERE id=?`,
            [title, category, location, year, image_url, description, is_active ?? 1, sort_order || 0, req.params.id]
        );
        res.json({ status: 'success', message: 'อัปเดตสำเร็จ' });
    } catch (e) {
        res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: e.message });
    }
};

exports.remove = async (req, res) => {
    await ensureTable();
    try {
        await db.query(`DELETE FROM ${TABLE} WHERE id = ?`, [req.params.id]);
        res.json({ status: 'success', message: 'ลบสำเร็จ' });
    } catch (e) {
        res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: e.message });
    }
};
