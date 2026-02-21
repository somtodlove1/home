const express = require('express');
const router = express.Router();
const requestController = require('../controllers/requestController');

// Public: ส่งคำขอบริการ (จาก form หน้าบ้าน)
router.post('/', requestController.createRequest);

// Admin: ดึงคำขอทั้งหมด
router.get('/', requestController.getAllRequests);

// Admin: ดึงคำขอตาม ID
router.get('/:id', requestController.getRequestById);

// Admin: อัปเดตสถานะ
router.put('/:id/status', requestController.updateRequestStatus);

// Admin: ลบคำขอ
router.delete('/:id', requestController.deleteRequest);

module.exports = router;
