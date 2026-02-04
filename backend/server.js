const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes'); // เรียก Route มา
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// --- เรียกใช้ Route ---
// ใครเข้ามารหัส /api/auth ให้ไปดูที่ไฟล์ authRoutes
app.use('/api/auth', authRoutes); 

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});