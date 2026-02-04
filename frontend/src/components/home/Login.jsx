import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // --- ส่วนนี้คือจุดจำลองการตรวจสอบรหัสผ่าน ---
    // ในอนาคตคุณจะเปลี่ยนตรงนี้เป็นการดึงจาก Firebase หรือ API
    if (email === 'admin@sittithong.com' && password === '123456') {
      
      // 1. สร้างข้อมูล User และ Role จำลอง
      const userData = { name: 'โอเสือกิม', email: email };
      const role = 'admin';

      // 2. บันทึกลง localStorage (นี่คือข้อมูลที่ ProtectedRoute จะไปดึง)
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('role', role);

      // 3. ส่งไปหน้า Admin ทันที
      alert("เข้าสู่ระบบสำเร็จในฐานะ Admin");
      navigate('/admin'); 
    } else {
      alert("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-md">
        
        {/* Card ลอยตัวสวยๆ */}
        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-blue-900/10 p-10 md:p-12 border border-slate-100">
          
          {/* Logo / Title */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-2xl shadow-lg shadow-blue-200 mb-4 rotate-3">
              <span className="text-white text-3xl font-black">S</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">เข้าสู่ระบบ</h1>
            <p className="text-slate-400 text-sm mt-1 font-medium">สิทธิทองคำดี ก่อสร้าง</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mb-2 block ml-1">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@sittithong.com"
                className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-blue-600 outline-none transition-all placeholder:text-slate-300"
                required
              />
            </div>

            <div>
              <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mb-2 block ml-1">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-blue-600 outline-none transition-all placeholder:text-slate-300"
                required
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-100 hover:bg-blue-700 hover:shadow-blue-200 transition-all active:scale-[0.98] mt-4"
            >
              Sign In
            </button>
          </form>

          <div className="mt-8 text-center">
            <button className="text-slate-400 text-xs hover:text-blue-600 transition-colors">
              ลืมรหัสผ่านใช่หรือไม่?
            </button>
          </div>

        </div>

        <p className="text-center text-slate-400 text-[10px] mt-8 uppercase tracking-widest font-bold">
          © 2026 Sittithong Construction. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Login;