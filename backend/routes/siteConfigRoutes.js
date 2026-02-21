const express = require('express');
const router = express.Router();
const siteConfigController = require('../controllers/siteConfigController');

// Public: ดึงข้อมูลไปแสดงหน้าเว็บ
router.get('/', siteConfigController.getConfigs);

// Admin: บันทึกการแก้ไข
router.post('/', siteConfigController.updateConfigs);

module.exports = router;
