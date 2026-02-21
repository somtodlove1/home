const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Admin: ดึงสถิติ Dashboard
router.get('/stats', userController.getDashboardStats);

// Admin: ดึง User ทั้งหมด
router.get('/', userController.getAllUsers);

// Admin: ดึง User ตาม ID
router.get('/:id', userController.getUserById);

// Admin: อัปเดต Role
router.put('/:id/role', userController.updateUserRole);

// Admin: ลบ User
router.delete('/:id', userController.deleteUser);

module.exports = router;
