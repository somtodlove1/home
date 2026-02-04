import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/home/Navbar';
import Footer from '../components/home/Footer';

const HouseDetailPage = () => {
  // จำลองการรับ ID จาก URL (เช่น /house/1)
  const { id } = useParams();

  // 🔄 เลื่อนหน้าจอไปบนสุดเสมอเมื่อเข้ามาหน้านี้
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // ข้อมูลจำลอง (Mock Data) - ของจริงอาจดึงจาก Database
  const house = {
    name: "Modern Luxury",
    price: "3,500,000 - 4,200,000",
    area: "185",
    bedrooms: 3,
    bathrooms: 3,
    parking: 2,
    desc: "แบบบ้านสไตล์โมเดิร์น ที่เน้นความโปร่งโล่งสบาย ผสมผสานความหรูหราและฟังก์ชันการใช้งานที่ลงตัว",
    mainImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80",
    planImage: "https://images.unsplash.com/photo-1595846519845-68e298c2edd8?w=800&q=80", // รูปแปลนสมมติ
  };

  return (
    <div className="font-sans bg-white">
      <Navbar />

      {/* 🏡 SECTION 1: Hero & Info Bar */}
      <div className="relative">
        {/* รูปปกใหญ่ */}
        <div className="h-[500px] w-full overflow-hidden">
            <img src={house.mainImage} alt={house.name} className="w-full h-full object-cover" />
            
            {/* ปุ่ม VR/360 (ถ้ามี) */}
            <div className="absolute top-10 right-10">
                <button className="bg-blue-900/80 backdrop-blur text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-800 transition">
                    <span>📷</span> 360° View
                </button>
            </div>
        </div>

        {/* แถบข้อมูลสีน้ำเงิน (ตามแบบ) */}
        <div className="bg-blue-900 text-white py-8">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
                
                {/* ชื่อแบบบ้าน */}
                <div className="text-center md:text-left">
                    <h1 className="text-4xl font-bold uppercase tracking-wide">{house.name}</h1>
                    <p className="text-blue-300 mt-1">รหัสแบบ: H-{id || '001'}</p>
                </div>

                {/* สเปคหลัก (ไอคอน) */}
                <div className="flex gap-8 text-center">
                    <div>
                        <div className="text-2xl font-bold">{house.area}</div>
                        <div className="text-xs text-blue-300 uppercase">ตร.ม.</div>
                    </div>
                    <div className="w-px bg-blue-700 h-10"></div>
                    <div>
                        <div className="text-2xl font-bold">{house.bedrooms}</div>
                        <div className="text-xs text-blue-300 uppercase">ห้องนอน</div>
                    </div>
                    <div className="w-px bg-blue-700 h-10"></div>
                    <div>
                        <div className="text-2xl font-bold">{house.bathrooms}</div>
                        <div className="text-xs text-blue-300 uppercase">ห้องน้ำ</div>
                    </div>
                </div>

                {/* ราคา */}
                <div className="text-center md:text-right">
                    <div className="text-sm text-blue-300">ราคาประเมินก่อสร้าง</div>
                    <div className="text-2xl font-bold text-orange-400">{house.price} บาท</div>
                </div>
            </div>
        </div>
      </div>

      {/* 📐 SECTION 2: แบบแปลน (Floor Plan) */}
      <div className="container mx-auto px-4 py-16">
        <div className="flex justify-between items-end mb-8 border-b pb-4">
            <h2 className="text-3xl font-bold text-blue-900">แบบบ้าน</h2>
            <button className="flex items-center gap-2 text-gray-500 hover:text-blue-900 transition">
                <span>⬇️</span> ดาวน์โหลดแปลนบ้าน
            </button>
        </div>
        
        <div className="flex justify-center bg-gray-50 p-8 rounded-xl border border-gray-100">
            {/* รูปแปลน (ใช้รูป Mockup ไปก่อน) */}
             <img src="https://images.unsplash.com/photo-1595846519845-68e298c2edd8?w=800&q=80" alt="Floor Plan" className="max-w-full h-auto shadow-lg opacity-80" />
        </div>
      </div>

      {/* 🖼️ SECTION 3: รูปแทรก (Exterior View 2) */}
      <div className="h-[400px] w-full overflow-hidden mb-16">
          <img src="https://images.unsplash.com/photo-1600596542815-2250c3d550e0?w=1200&q=80" alt="House View" className="w-full h-full object-cover" />
      </div>

      {/* 📋 SECTION 4: รายละเอียดบ้าน (Blue Section) */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16 relative overflow-hidden">
        {/* ลายน้ำจางๆ เป็นรูปบ้าน (Optional) */}
        <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
             <svg width="400" height="400" viewBox="0 0 24 24" fill="white"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
        </div>

        <div className="container mx-auto px-4 relative z-10">
            <h2 className="text-3xl font-bold mb-10 text-center">รายละเอียดบ้าน</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                {/* ฝั่งซ้าย: พื้นที่ใช้งาน */}
                <div>
                    <h3 className="text-xl font-bold border-b border-blue-600 pb-2 mb-4 text-blue-200">พื้นที่ใช้งาน</h3>
                    <ul className="space-y-4">
                        <li className="flex justify-between">
                            <span>พื้นที่ใช้สอยรวม</span>
                            <span className="font-bold">{house.area} ตร.ม.</span>
                        </li>
                        <li className="flex justify-between">
                            <span>ขนาดที่ดินขั้นต่ำ</span>
                            <span className="font-bold">50 ตร.ว.</span>
                        </li>
                        <li className="flex justify-between">
                            <span>หน้ากว้างบ้าน</span>
                            <span className="font-bold">12.50 ม.</span>
                        </li>
                         <li className="flex justify-between">
                            <span>ความลึกบ้าน</span>
                            <span className="font-bold">10.00 ม.</span>
                        </li>
                    </ul>
                </div>

                {/* ฝั่งขวา: ฟังก์ชันอื่นๆ */}
                <div>
                    <h3 className="text-xl font-bold border-b border-blue-600 pb-2 mb-4 text-blue-200">ฟังก์ชันอื่นๆ</h3>
                    <ul className="grid grid-cols-2 gap-4">
                        <li className="flex items-center gap-3">
                            <span className="bg-blue-700 p-2 rounded-full">🛏️</span> {house.bedrooms} ห้องนอน
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="bg-blue-700 p-2 rounded-full">🚿</span> {house.bathrooms} ห้องน้ำ
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="bg-blue-700 p-2 rounded-full">🚗</span> {house.parking} ที่จอดรถ
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="bg-blue-700 p-2 rounded-full">🍽️</span> 1 ห้องครัว
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="bg-blue-700 p-2 rounded-full">📺</span> 1 ห้องโถง
                        </li>
                    </ul>
                </div>
            </div>

            {/* ปุ่มประเมินราคา */}
            <div className="text-center mt-12">
                 <Link to="/contact">
                    <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-full font-bold shadow-lg transform hover:scale-105 transition">
                        สอบถาม / ประเมินราคาก่อสร้าง
                    </button>
                 </Link>
            </div>
        </div>
      </div>

      {/* 🏠 SECTION 5: ดูแบบบ้านอื่นๆ (Related) */}
      <div className="container mx-auto px-4 py-16">
         <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-gray-800">ดูแบบบ้านอื่นๆ</h3>
            <div className="w-16 h-1 bg-orange-500 mx-auto mt-2 rounded-full"></div>
         </div>

         {/* Grid บ้านตัวอย่าง (Reuse Mock) */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
                <div key={item} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition group cursor-pointer">
                    <div className="h-48 overflow-hidden relative">
                         <img src={`https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?w=500&q=80&ixlib=rb-4.0.3&auto=format&fit=crop&bg=${item}`} alt="House" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                         <span className="absolute top-2 right-2 bg-blue-900 text-white text-xs px-2 py-1 rounded">Modern</span>
                    </div>
                    <div className="p-4">
                        <h4 className="font-bold text-lg mb-1">Modern Home {item}</h4>
                        <p className="text-gray-500 text-sm mb-3">3 ห้องนอน 2 ห้องน้ำ • 120 ตร.ม.</p>
                        <Link to={`/house-model/${item}`} className="block text-center border border-blue-900 text-blue-900 py-2 rounded hover:bg-blue-900 hover:text-white transition">
                            ดูรายละเอียด
                        </Link>
                    </div>
                </div>
            ))}
         </div>
         
         <div className="text-center mt-10">
            <button className="text-gray-500 hover:text-blue-900 font-bold border-b border-gray-300 hover:border-blue-900 transition pb-1">
                - ดูแบบบ้านทั้งหมด -
            </button>
         </div>
      </div>

      <Footer />
    </div>
  );
};

export default HouseDetailPage;