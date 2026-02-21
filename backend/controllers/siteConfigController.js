const db = require('../config/db');

// สร้างตาราง site_configs อัตโนมัติถ้ายังไม่มี
const ensureTable = async () => {
    await db.query(`
        CREATE TABLE IF NOT EXISTS site_configs (
            id INT PRIMARY KEY AUTO_INCREMENT,
            config_key VARCHAR(100) UNIQUE NOT NULL,
            config_value LONGTEXT,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )
    `);
};

// ดึง Config ทั้งหมด
exports.getConfigs = async (req, res) => {
    try {
        await ensureTable();
        const [rows] = await db.query('SELECT config_key, config_value FROM site_configs');

        // แปลง Array of rows -> Object { key: value }
        const configs = {};
        rows.forEach(row => {
            try {
                configs[row.config_key] = JSON.parse(row.config_value);
            } catch {
                configs[row.config_key] = row.config_value;
            }
        });

        res.json({ status: 'success', data: configs });
    } catch (error) {
        console.error('Get Configs Error:', error);
        res.status(500).json({ message: 'เกิดข้อผิดพลาดในการดึงข้อมูล' });
    }
};

// บันทึก/อัปเดต Configs (รับมาเป็น Object)
exports.updateConfigs = async (req, res) => {
    const configs = req.body;

    if (!configs || typeof configs !== 'object') {
        return res.status(400).json({ message: 'ข้อมูลไม่ถูกต้อง' });
    }

    try {
        await ensureTable();
        const keys = Object.keys(configs);

        const promises = keys.map(key => {
            let value = configs[key];
            if (typeof value === 'object') {
                value = JSON.stringify(value);
            }
            return db.query(
                `INSERT INTO site_configs (config_key, config_value) 
                 VALUES (?, ?) 
                 ON DUPLICATE KEY UPDATE config_value = VALUES(config_value)`,
                [key, value]
            );
        });

        await Promise.all(promises);

        res.json({ status: 'success', message: 'บันทึกข้อมูลเรียบร้อย' });
    } catch (error) {
        console.error('Update Configs Error:', error);
        res.status(500).json({ message: 'เกิดข้อผิดพลาดในการบันทึกข้อมูล' });
    }
};
