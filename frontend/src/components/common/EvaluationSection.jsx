import React from 'react';
import { ImagePlus, Send } from 'lucide-react'; 
// ถ้ายังไม่ลง icon ให้พิมพ์: npm install lucide-react ใน terminal

const EvaluationSection = () => {
  return (
    <section id="evaluation-form" className="py-16 px-4 bg-gray-50 overflow-hidden">
      <div className="container mx-auto max-w-6xl relative flex items-center justify-center min-h-[500px]">

        {/* 1. รูปภาพพื้นหลัง (ช่างซ่อมไฟ) */}
        {/* ซ่อนในมือถือ (hidden) โชว์ในจอใหญ่ (lg:block) */}
        <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-[45%] h-[90%] rounded-3xl overflow-hidden shadow-xl z-0">
          <img 
            src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80" 
            alt="ช่างซ่อม" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* 2. ตัวแบบฟอร์มสีน้ำเงิน (Card) */}
        {/* ปรับ margin-left (ml-auto) เพื่อให้เอียงไปทางขวาในจอใหญ่ */}
        <div className="relative z-10 w-full lg:w-[65%] lg:ml-auto bg-[#0F4C81] rounded-[30px] p-8 md:p-10 shadow-2xl text-white">
          
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center lg:text-left">
            ส่งข้อมูลประเมินราคาซ่อมเพิ่มเติม
          </h2>

          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* แถว 1 */}
              <div>
                <label className="block text-sm font-medium mb-1 pl-2">ชื่อ-นามสกุล</label>
                <input type="text" className="w-full rounded-full px-4 py-2 text-gray-800 outline-none focus:ring-2 focus:ring-blue-300" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 pl-2">ที่อยู่</label>
                <input type="text" className="w-full rounded-full px-4 py-2 text-gray-800 outline-none focus:ring-2 focus:ring-blue-300" />
              </div>

              {/* แถว 2 */}
              <div>
                <label className="block text-sm font-medium mb-1 pl-2">เบอร์โทรศัพท์</label>
                <input type="text" className="w-full rounded-full px-4 py-2 text-gray-800 outline-none focus:ring-2 focus:ring-blue-300" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 pl-2">ช่วงเวลาติดต่อ</label>
                <input type="text" className="w-full rounded-full px-4 py-2 text-gray-800 outline-none focus:ring-2 focus:ring-blue-300" />
              </div>

              {/* แถว 3 */}
              <div>
                <label className="block text-sm font-medium mb-1 pl-2">สิ่งที่ต้องการ</label>
                <input type="text" className="w-full rounded-full px-4 py-2 text-gray-800 outline-none focus:ring-2 focus:ring-blue-300" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 pl-2">ความคิดเห็นเพิ่มเติม</label>
                <input type="text" className="w-full rounded-full px-4 py-2 text-gray-800 outline-none focus:ring-2 focus:ring-blue-300" />
              </div>
            </div>

            {/* ส่วนปุ่ม Upload และ Submit */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-6 pt-4">
              
              {/* ปุ่มอัปโหลดรูป */}
              <div className="w-full md:w-auto">
                <label className="block text-sm font-medium mb-1 pl-2">รูปภาพ</label>
                <button type="button" className="flex items-center justify-center gap-2 bg-white text-[#0F4C81] px-6 py-2 rounded-full font-bold hover:bg-gray-100 transition-colors w-full md:w-auto">
                  <ImagePlus size={20} />
                  อัปโหลด
                </button>
              </div>

              {/* ปุ่มส่งข้อมูล */}
              <div className="w-full md:w-auto mt-4 md:mt-0">
                 {/* เว้นที่ว่างไว้เพื่อให้ตรงกับดีไซน์ หรือใส่ label ว่างๆ */}
                 <div className="hidden md:block h-6"></div>
                 <button type="submit" className="flex items-center justify-center gap-2 bg-white text-[#0F4C81] px-8 py-2 rounded-full font-bold hover:bg-gray-100 transition-colors w-full md:w-auto">
                  <Send size={20} />
                  ส่งข้อมูล
                </button>
              </div>

            </div>
          </form>

        </div>
      </div>
    </section>
  );
};

export default EvaluationSection;