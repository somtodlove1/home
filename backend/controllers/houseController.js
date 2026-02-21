const db = require('../config/db');

// ==================== ดึงแบบบ้านทั้งหมด ====================
exports.getAllHouses = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM house_models ORDER BY id DESC');
        res.json({ status: 'success', data: rows });
    } catch (error) {
        console.error('Error fetching houses:', error);
        res.status(500).json({ message: 'เกิดข้อผิดพลาดในการดึงข้อมูลแบบบ้าน' });
    }
};

// ==================== ดึงแบบบ้านตาม ID ====================
exports.getHouseById = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM house_models WHERE id = ?', [req.params.id]);
        if (rows.length === 0) {
            return res.status(404).json({ message: 'ไม่พบแบบบ้าน' });
        }
        res.json({ status: 'success', data: rows[0] });
    } catch (error) {
        console.error('Error fetching house:', error);
        res.status(500).json({ message: 'เกิดข้อผิดพลาด' });
    }
};

// ==================== เพิ่มแบบบ้าน ====================
exports.createHouse = async (req, res) => {
    const { name, description, price, bedrooms, bathrooms, area, floors, image_url } = req.body;

    try {
        const [result] = await db.query(
            `INSERT INTO house_models (name, description, price, bedrooms, bathrooms, area, floors, image_url) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [name, description, price, bedrooms, bathrooms, area, floors, image_url]
        );
        res.status(201).json({ status: 'success', message: 'เพิ่มแบบบ้านสำเร็จ', id: result.insertId });
    } catch (error) {
        console.error('Error creating house:', error);
        res.status(500).json({ message: 'เกิดข้อผิดพลาดในการเพิ่มแบบบ้าน' });
    }
};

// ==================== แก้ไขแบบบ้าน ====================
exports.updateHouse = async (req, res) => {
    const { name, description, price, bedrooms, bathrooms, area, floors, image_url } = req.body;

    try {
        await db.query(
            `UPDATE house_models SET name=?, description=?, price=?, bedrooms=?, bathrooms=?, area=?, floors=?, image_url=? 
             WHERE id = ?`,
            [name, description, price, bedrooms, bathrooms, area, floors, image_url, req.params.id]
        );
        res.json({ status: 'success', message: 'อัปเดตแบบบ้านสำเร็จ' });
    } catch (error) {
        console.error('Error updating house:', error);
        res.status(500).json({ message: 'เกิดข้อผิดพลาด' });
    }
};

// ==================== ลบแบบบ้าน ====================
exports.deleteHouse = async (req, res) => {
    try {
        await db.query('DELETE FROM house_models WHERE id = ?', [req.params.id]);
        res.json({ status: 'success', message: 'ลบแบบบ้านสำเร็จ' });
    } catch (error) {
        console.error('Error deleting house:', error);
        res.status(500).json({ message: 'เกิดข้อผิดพลาด' });
    }
};
