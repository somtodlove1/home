import React from 'react';
import Navbar from '../components/home/Navbar';
import Footer from '../components/home/Footer';

const ContactPage = () => {
  return (
    <div className="font-sans bg-gray-50 min-h-screen flex flex-col justify-between">
      <Navbar />

      {/* 🖼️ ส่วนที่ 1: ภาพปกด้านบน (Hero Image) */}
      <div className="w-full h-[400px] md:h-[500px]">
        <img 
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80" 
            alt="Hero Contact" 
            className="w-full h-full object-cover"
        />
      </div>

      {/* ⬛ ส่วนที่ 2: กล่องข้อมูลติดต่อ (Dark Section) */}
      <div className="container mx-auto px-4 -mt-20 md:-mt-32 relative z-10 mb-16">
        <div className="bg-gray-900 text-white rounded-xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
            
            {/* 📝 ฝั่งซ้าย: ข้อมูลติดต่อ */}
            <div className="w-full md:w-1/2 p-8 md:p-12 relative overflow-hidden">
                {/* Background Image จางๆ ด้านหลัง Text */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <img src="https://images.unsplash.com/photo-1613545325278-f24b0cae1224?w=800&q=80" className="w-full h-full object-cover" alt="bg" />
                </div>
                
                <div className="relative z-10">
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">ก่อสร้าง สิทธิทองคําดี</h1>
                    <p className="text-gray-400 mb-8 text-sm md:text-base">
                        สร้างบ้าน ซ่อมบ้าน ต่อเติม ครบจบในที่เดียว<br/>
                        เราคือผู้เชี่ยวชาญด้านงานก่อสร้างและซ่อมแซมทุกรูปแบบ
                    </p>

                    <div className="space-y-6">
                        {/* โทรศัพท์ */}
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center flex-shrink-0">
                                📞
                            </div>
                            <span className="text-xl font-medium">094-507-6062</span>
                        </div>

                        {/* Line */}
                        <div className="flex items-center gap-4">
                             <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                                💬
                            </div>
                            <span className="text-xl font-medium">@PG888</span>
                        </div>

                        {/* Email */}
                        <div className="flex items-center gap-4">
                             <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center flex-shrink-0">
                                ✉️
                            </div>
                            <span className="text-lg">toflo@gmail.com</span>
                        </div>

                        {/* ที่อยู่ */}
                        <div className="flex items-start gap-4">
                             <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                📍
                            </div>
                            <span className="text-gray-300 leading-relaxed">
                                ถนน มิตรไมตรี ตำบล บางเมืองใหม่<br/>
                                อำเภอเมืองสมุทรปราการ สมุทรปราการ 10270
                            </span>
                        </div>

                        {/* Facebook */}
                        <div className="flex items-center gap-4 pt-4 border-t border-gray-700">
                             <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                                f
                            </div>
                            <span className="text-lg font-medium">ก่อสร้าง สิทธิทองคําดี-โอสือทีม</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* 🗺️ ฝั่งขวา: แผนที่ (Google Map) */}
            <div className="w-full md:w-1/2 min-h-[400px] bg-gray-200">
                <iframe 
                    title="map"
                    className="w-full h-full"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3877.075486872583!2d100.5955683!3d13.6282367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e2a6d716260e0d%3A0x600f64c6c2132e0!2z4LiW4LiZ4LiZ4Lih4Li04LiV4Lij4LmE4Lih4LiV4Lij4Li1IOC4leC4s-C4aOC4peC4muC4suC4h-C5gOC4oeC4tOC4reC4h-C5g-C4q-C4oeC5iA!5e0!3m2!1sth!2sth!4v1650000000000!5m2!1sth!2sth" 
                    style={{ border: 0 }} 
                    allowFullScreen="" 
                    loading="lazy"
                ></iframe>
            </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ContactPage;