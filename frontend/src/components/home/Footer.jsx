import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Footer = () => {
  const [info, setInfo] = useState({
    phone: '089-999-9999',
    line: '@sitthong',
    email: 'contact@sitthong.com',
    address: 'กรุงเทพมหานคร',
    company_name: 'สิทธิ์ทองคำดี',
    company_slogan: 'เรามุ่งมั่นสร้างบ้านที่มีคุณภาพ ด้วยทีมงานมืออาชีพและวัสดุมาตรฐานสากล เพื่อให้บ้านของคุณเป็นมากกว่าที่อยู่อาศัย แต่คือความสุขของทุกคนในครอบครัว',
  });

  useEffect(() => {
    axios.get(`${API}/configs`).then(res => {
      const c = res.data.data || {};
      if (c.contact_info) setInfo(prev => ({ ...prev, ...c.contact_info }));
    }).catch(() => { });
  }, []);

  return (
    <footer className="bg-blue-950 text-white pt-16 pb-6">
      <div className="container mx-auto px-4">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-blue-900 pb-12">

          {/* Logo & Info */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">{info.company_name} <span className="text-orange-500">ก่อสร้าง</span></h3>
            <p className="text-gray-400 leading-relaxed max-w-sm">
              {info.company_slogan}
            </p>
          </div>

          {/* เมนู */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">เมนูหลัก</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="/" className="hover:text-orange-500 transition">หน้าแรก</a></li>
              <li><a href="/about" className="hover:text-orange-500 transition">เกี่ยวกับเรา</a></li>
              <li><a href="/renovate" className="hover:text-orange-500 transition">บริการ</a></li>
              <li><a href="/contact" className="hover:text-orange-500 transition">ติดต่อเรา</a></li>
            </ul>
          </div>

          {/* ติดต่อ */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">ติดต่อเรา</h4>
            <ul className="space-y-3 text-gray-400">
              <li>📞 {info.phone}</li>
              <li>💬 Line: {info.line}</li>
              <li>📧 {info.email}</li>
              <li>📍 {info.address}</li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="text-center text-gray-600 text-sm">
          © {new Date().getFullYear()} {info.company_name}. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;