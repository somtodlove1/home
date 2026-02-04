import React from 'react';

const CtaSection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-800 relative overflow-hidden">
      {/* ลวดลายพื้นหลังจางๆ */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white mix-blend-overlay blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-blue-400 mix-blend-overlay blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
          พร้อมสร้างบ้านในฝันของคุณหรือยัง?
        </h2>
        <p className="text-blue-200 text-lg mb-10 max-w-2xl mx-auto">
          อย่าปล่อยให้งบบานปลาย ปรึกษาผู้เชี่ยวชาญจากสิทธิ์ทองคำดีวันนี้ 
          ประเมินราคาฟรี ไม่มีค่าใช้จ่ายแอบแฝง
        </p>
        
        <div className="flex flex-col md:flex-row justify-center gap-4">
          <button className="bg-orange-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-600 transition shadow-lg transform hover:-translate-y-1">
            แอดไลน์ปรึกษาฟรี
          </button>
          <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-blue-900 transition">
            โทร 089-999-9999
          </button>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;