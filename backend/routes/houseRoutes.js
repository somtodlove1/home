const express = require('express');
const router = express.Router();
const houseController = require('../controllers/houseController');

// Public: ดึงแบบบ้านทั้งหมด
router.get('/', houseController.getAllHouses);

// Public: ดึงแบบบ้านตาม ID
router.get('/:id', houseController.getHouseById);

// Admin: เพิ่มแบบบ้าน
router.post('/', houseController.createHouse);

// Admin: แก้ไขแบบบ้าน
router.put('/:id', houseController.updateHouse);

// Admin: ลบแบบบ้าน
router.delete('/:id', houseController.deleteHouse);

module.exports = router;
