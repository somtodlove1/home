import React from 'react';
import { Navigate } from 'react-router-dom';

/**
 * ProtectedRoute Component
 * @param {children} - หน้า Page ที่เราต้องการจะปกป้อง (เช่น AdminAbout)
 * @param {roleRequired} - สิทธิ์ที่ต้องการเพื่อเข้าหน้านี้ (เช่น 'admin')
 */
const ProtectedRoute = ({ children, roleRequired }) => {
    // 1. ดึงข้อมูลจาก localStorage ที่เราบันทึกไว้ตอน Login
    const user = JSON.parse(localStorage.getItem('user'));
    const userRole = localStorage.getItem('role');

    // 2. ถ้าไม่มีข้อมูล user (แปลว่ายังไม่ได้ Login) 
    // ให้ส่งกลับไปหน้า Login ทันที
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // 3. ถ้า Login แล้ว แต่สิทธิ์ (Role) ไม่ตรงกับที่กำหนดไว้
    // เช่น เป็น 'user' ธรรมดา แต่จะแอบเข้าหน้า 'admin'
    // ให้ส่งกลับไปหน้าแรก (Home)
    if (roleRequired && userRole !== roleRequired) {
        return <Navigate to="/" replace />;
    }

    // 4. ถ้าผ่านเงื่อนไขทั้งหมด (Login แล้ว และสิทธิ์ถูกต้อง)
    // ให้แสดงหน้า Page (children) นั้นๆ ได้เลย
    return children;
};

export default ProtectedRoute;