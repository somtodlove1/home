import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-blue-950 text-white pt-16 pb-6">
      <div className="container mx-auto px-4">
        
        {/* Grid แบ่ง 3 ส่วน */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-blue-900 pb-12">
          
          {/* Logo & Info */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">สิทธิ์ทองคำดี <span className="text-orange-500">ก่อสร้าง</span></h3>
            <p className="text-gray-400 leading-relaxed max-w-sm">
              เรามุ่งมั่นสร้างบ้านที่มีคุณภาพ ด้วยทีมงานมืออาชีพและวัสดุมาตรฐานสากล 
              เพื่อให้บ้านของคุณเป็นมากกว่าที่อยู่อาศัย แต่คือความสุขของทุกคนในครอบครัว
            </p>
          </div>

          {/* เมนู */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">เมนูหลัก</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-orange-500 transition">หน้าแรก</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">เกี่ยวกับเรา</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">บริการ</a></li>
              <li><a href="#" className="hover:text-orange-500 transition">ผลงาน</a></li>
            </ul>
          </div>

          {/* ติดต่อ */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">ติดต่อเรา</h4>
            <ul className="space-y-3 text-gray-400">
              <li>📞 089-999-9999</li>
              <li>💬 Line: @sitthong</li>
              <li>📧 contact@sitthong.com</li>
              <li>📍 กรุงเทพมหานคร</li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="text-center text-gray-600 text-sm">
          © 2024 Sitthongkamdee Construction. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;