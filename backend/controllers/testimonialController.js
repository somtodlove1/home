const db = require('../config/db');

const TABLE = 'testimonials';

const ensureTable = async () => {
    await db.query(`CREATE TABLE IF NOT EXISTS ${TABLE} (
        id INT PRIMARY KEY AUTO_INCREMENT,
        customer_name VARCHAR(255) NOT NULL,
        location VARCHAR(100),
        project_type VARCHAR(100),
        rating INT DEFAULT 5,
        review_text TEXT NOT NULL,
        avatar_letter VARCHAR(5),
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
    const { customer_name, location, project_type, rating, review_text, avatar_letter, is_active, sort_order } = req.body;
    try {
        const [r] = await db.query(
            `INSERT INTO ${TABLE} (customer_name, location, project_type, rating, review_text, avatar_letter, is_active, sort_order)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [customer_name, location, project_type, rating || 5, review_text, avatar_letter || customer_name?.charAt(0), is_active ?? 1, sort_order || 0]
        );
        res.status(201).json({ status: 'success', message: 'เพิ่มรีวิวสำเร็จ', id: r.insertId });
    } catch (e) {
        res.status(500).json({ message: 'เกิดข้อผิดพลาด', error: e.message });
    }
};

exports.update = async (req, res) => {
    await ensureTable();
    const { customer_name, location, project_type, rating, review_text, avatar_letter, is_active, sort_order } = req.body;
    try {
        await db.query(
            `UPDATE ${TABLE} SET customer_name=?, location=?, project_type=?, rating=?, review_text=?, avatar_letter=?, is_active=?, sort_order=? WHERE id=?`,
            [customer_name, location, project_type, rating || 5, review_text, avatar_letter || customer_name?.charAt(0), is_active ?? 1, sort_order || 0, req.params.id]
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
