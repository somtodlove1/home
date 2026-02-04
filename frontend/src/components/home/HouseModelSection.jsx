import React from 'react';
import { Link } from 'react-router-dom'; // 👈 1. เพิ่มบรรทัดนี้

// ---------------------------------------------
// 🟢 ส่วนที่ 1: Component Function
// ---------------------------------------------
const HouseModelSection = () => {
  
  // ---------------------------------------------
  // 🟡 ส่วนที่ 2: เตรียมวัตถุดิบ (Data)
  // ---------------------------------------------
  const houseModels = [
    { 
      id: 1, 
      name: "MODERN A1", 
      price: "2.5 ลบ.", 
      img: "https://images.unsplash.com/photo-1600596542815-2a4d9f801d69?w=500&q=80" 
    },
    { 
      id: 2, 
      name: "NORDIC B2", 
      price: "3.2 ลบ.", 
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&q=80" 
    },
    { 
      id: 3, 
      name: "LUXURY C3", 
      price: "5.9 ลบ.", 
      img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500&q=80" 
    }
  ];

  // ---------------------------------------------
  // 🔴 ส่วนที่ 3: ส่งของออกไปแสดงผล (Return JSX)
  // ---------------------------------------------
  return (
    <section className="container mx-auto px-4 py-16">
      
      {/* หัวข้อด้านบน */}
      <h2 className="text-3xl font-bold text-blue-900 mb-8">แบบบ้านยอดนิยม</h2>

      {/* Grid: ตัวจัดระเบียบ */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* 🔥🔥🔥 เริ่มโซนเครื่องจักร (Map Loop) 🔥🔥🔥 */}
        {houseModels.map((house) => (
            
            // 📦 สร้างการ์ดบ้าน 1 หลัง
            <div key={house.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
                
                {/* 🖼️ ส่วนรูปภาพ */}
                <div className="h-64 overflow-hidden relative">
                    <img 
                        src={house.img} 
                        alt={house.name} 
                        className="w-full h-full object-cover hover:scale-110 transition duration-500" 
                    />
                </div>

                {/* 📝 ส่วนเนื้อหา (ชื่อ + ราคา) */}
                <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-800">{house.name}</h3>
                    <p className="text-blue-600 font-semibold mt-2">เริ่มต้น {house.price}</p>
                    
                    {/* 👇 2. ครอบปุ่มด้วย Link เพื่อส่งไปหน้า HouseDetailPage */}
                    <Link to={`/house-model/${house.id}`}>
                        <button className="mt-4 w-full border border-blue-900 text-blue-900 py-2 rounded hover:bg-blue-900 hover:text-white transition">
                            ดูรายละเอียด
                        </button>
                    </Link>
                </div>

            </div>

        ))}
        {/* 🔥🔥🔥 จบโซนเครื่องจักร 🔥🔥🔥 */}

      </div>
    </section>
  );
};

export default HouseModelSection;