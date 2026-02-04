import React from 'react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="relative h-[500px] md:h-[600px] flex items-center overflow-hidden">
      
      {/* --- 1. ส่วนพื้นหลัง (Background) --- */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80" 
          alt="Construction Site" 
          className="w-full h-full object-cover"
        />
        {/* Gradient: ใช้สีโทนดำอมน้ำเงินเข้ม ไล่เฉดเพื่อให้ตัวหนังสืออ่านง่าย */}
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-l from-slate-900/90 via-slate-900/60 to-transparent"></div>
      </div>

      {/* --- 2. ส่วนเนื้อหา (Content) --- */}
      <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center items-center md:items-end text-center md:text-right">
         
         <div className="max-w-2xl">
            {/* หัวข้อรอง: สีฟ้าอ่อนๆ ให้ดูสบายตา */}
            <h2 className="text-lg md:text-2xl font-light text-blue-200 mb-2 tracking-wider uppercase">
              บริษัท รับเหมาก่อสร้างครบวงจร
            </h2>
            
            {/* ชื่อบริษัท: เน้นสีน้ำเงินสดใส (Blue-400) ตรงชื่อ */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight drop-shadow-md">
              <span className="text-blue-400">สิทธิทองคำดี</span> ก่อสร้าง
            </h1>
            
            <p className="text-base md:text-xl text-gray-200 mb-8 font-light">
              "มุ่งเน้นคุณภาพ ใส่ใจทุกรายละเอียด เพื่อความพึงพอใจสูงสุดของคุณ"
            </p>
            
            {/* ปุ่มกด: สีน้ำเงินเข้ม ไล่เฉด และมีเงาสีน้ำเงินเรืองแสง */}
            <Link to="/contact">
              <button className="group bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-blue-500/50 transform hover:-translate-y-1">
                ติดต่อเรา

              </button>
            </Link>
         </div>

      </div>
    </section>
  );
};

export default HeroSection;