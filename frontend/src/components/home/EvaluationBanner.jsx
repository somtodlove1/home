import React from 'react';
import { Link } from 'react-router-dom'; // 👈 Import Link เข้ามา

const EvaluationBanner = () => {
  return (
    <section className="bg-blue-50 py-20 relative">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white to-blue-50 z-0"></div>

      <div className="container mx-auto px-4 relative z-10">
        
        <div className="bg-blue-900 rounded-3xl p-10 text-white flex flex-col md:flex-row items-center justify-between shadow-xl">
            
            <div className="md:w-2/3 text-center md:text-left">
                <h3 className="text-3xl font-bold mb-2">ประเมินราคาบ้านเบื้องต้น</h3>
                <p className="text-blue-200">กรอกข้อมูลเพื่อให้เจ้าหน้าที่ติดต่อกลับ (ฟรี ไม่มีค่าใช้จ่าย)</p>
            </div>
            
            <div className="mt-6 md:mt-0">
                {/* 👇 เปลี่ยนจาก Button เป็น Link เพื่อให้กดแล้วไปหน้าอื่นได้ */}
                <Link to="/contact"> 
                    <button className="bg-white text-blue-900 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition shadow-lg hover:scale-105 transform duration-200">
                        คลิกประเมินราคา
                    </button>
                </Link>
            </div>

        </div>

      </div>
    </section>
  );
};

export default EvaluationBanner;