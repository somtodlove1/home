import React from 'react';

const ServiceSection = () => {
  return (
    <section className="bg-[#1e3a8a] py-20 relative overflow-hidden">
      {/* 🎨 พื้นหลังสีน้ำเงินเข้ม (Custom Blue) */}
      
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* 🖼️ ฝั่งซ้าย: รูปซ้อนกัน (Overlapping Images) */}
          <div className="w-full lg:w-1/2 relative h-[400px]">
             {/* รูปใหญ่ (อยู่ข้างหลัง) */}
             <img 
               src="https://images.unsplash.com/photo-1600607686527-6fb886090705?w=600&q=80" 
               alt="Construction 1" 
               className="absolute top-0 left-0 w-4/5 h-full object-cover rounded-lg shadow-2xl z-10"
             />
             
             {/* รูปเล็ก (ซ้อนอยู่ข้างหน้า-ขวาล่าง) */}
             <img 
               src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80" 
               alt="Construction 2" 
               className="absolute bottom-[-20px] right-0 w-3/5 h-3/4 object-cover rounded-lg shadow-xl border-4 border-white z-20"
             />
             
             {/* กรอบตกแต่ง */}
             <div className="absolute top-[-20px] left-[-20px] w-32 h-32 border-4 border-blue-400/30 rounded-lg z-0"></div>
          </div>

          {/* 📝 ฝั่งขวา: เนื้อหา */}
          <div className="w-full lg:w-1/2 text-white">
            <h4 className="text-blue-300 font-bold mb-2 uppercase tracking-wider">เกี่ยวกับเรา</h4>
            <h2 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
              รับเหมาก่อสร้าง <br/>
              <span className="text-blue-200">ซ่อมแซมบ้านทุกรูปแบบ</span>
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-8 border-l-4 border-blue-500 pl-6">
              สร้างบ้าน ซ่อมบ้าน ต่อเติม ครบจบในที่เดียว 
              ลูกค้าอยากได้แบบบ้านที่ชอบและงบประมาณที่ไม่บานปลาย 
              ไว้ใจให้เราดูแลบ้านของคุณด้วยมาตรฐานระดับสากล
            </p>
            
            <button className="bg-white text-blue-900 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition shadow-lg flex items-center gap-2">
              ปรึกษาเราฟรี <span>&rarr;</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ServiceSection;