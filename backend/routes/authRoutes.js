const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController'); // เรียกสมองมาใช้

// ถ้ามีคนยิง POST มาที่ /login ให้ไปเรียกฟังก์ชัน login ใน controller
router.post('/login', authController.login);

// อนาคตเพิ่ม Register ก็ง่าย:
// router.post('/register', authController.register);

module.exports = router;