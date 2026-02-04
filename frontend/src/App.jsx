import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// --- Import Pages หลัก ---
import HomePage from './pages/HomePage';
import ContactPage from './pages/ContactPage';
import HouseDetailPage from './pages/HouseDetailPage';
import RepairPage from './pages/RepairPage'; 
import EvaluationPage from './pages/EvaluationPage';
import ConstructionPage from './pages/ConstructionPage';
import RenovatePage from './pages/RenovatePage'; 
import AboutSection from './pages/AboutSection'; 
import AdminAbout from './pages/AdminAbout'; // อยู่ใน pages ถูกต้องแล้ว

// --- ➕ แก้ไขการ Import ตามโครงสร้างโฟลเดอร์ในรูปภาพ ---
import Login from './components/home/Login'; // ✅ แก้ตามรูป: อยู่ใน components/home
import ProtectedRoute from './components/protected/ProtectedRoute';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* --- Public Routes --- */}
        <Route path="/" element={<HomePage />} />
        <Route path="/repair" element={<RepairPage />} />
        <Route path="/evaluation" element={<EvaluationPage />} />
        <Route path="/construction" element={<ConstructionPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/house-model/:id" element={<HouseDetailPage />} />
        <Route path="/renovate" element={<RenovatePage />} />
        <Route path="/about" element={<AboutSection />} />

        {/* --- 🔐 Auth & Admin Routes --- */}
        
        {/* หน้า Login สำหรับ Admin */}
        <Route path="/login" element={<Login />} />

        {/* หน้าจัดการระบบ (Protected) */}
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute roleRequired="admin">
              <AdminAbout />
            </ProtectedRoute>
          } 
        />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;