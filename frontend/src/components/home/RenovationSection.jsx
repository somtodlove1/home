import React, { useRef, useState } from 'react';

// 👇 รับ Props เข้ามา (ถ้าไม่มีคนส่งมา จะใช้ค่า Default ข้างล่างแทน)
const RenovationSection = ({ title, subtitle, items }) => {
  
  // --- 1. ข้อมูลสำรอง (Default) สำหรับหน้า Home ---
  const defaultItems = [
    { title: "ต่อเติมครัวไทย", desc: "โครงสร้างแข็งแรง ลงเข็มไมโครไพล์", img: "https://images.unsplash.com/photo-1556912173-3db996ea0622?w=500&q=80" },
    { title: "รีโนเวทห้องน้ำ", desc: "ปูกระเบื้องใหม่ เปลี่ยนสุขภัณฑ์", img: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=500&q=80" },
    { title: "กั้นห้องกระจก", desc: "เพิ่มพื้นที่ใช้สอย", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500&q=80" },
    { title: "ทำโรงจอดรถ", desc: "หลังคาไวนิล เมทัลชีท", img: "https://images.unsplash.com/photo-1595846519845-68e298c2edd8?w=500&q=80" },
    { title: "ทาสีบ้านใหม่", desc: "สีเกรดพรีเมียม ติดทนนาน", img: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=500&q=80" },
  ];
  const defaultTitle = "บริการรีโนเวทและต่อเติม";
  const defaultSubtitle = "เปลี่ยนบ้านเก่าให้เป็นบ้านใหม่ ด้วยทีมงานมืออาชีพ";

  // --- 2. เลือกข้อมูลที่จะโชว์ (ถ้ามี Props ส่งมา ให้ใช้ Props, ถ้าไม่มี ให้ใช้ Default) ---
  const showTitle = title || defaultTitle;
  const showSubtitle = subtitle || defaultSubtitle;
  const showItems = items || defaultItems;

  // --- Logic การลากเมาส์ (เหมือนเดิม) ---
  const sliderRef = useRef(null);
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e) => {
    setIsDown(true);
    sliderRef.current.classList.add('cursor-grabbing');
    sliderRef.current.classList.remove('cursor-grab');
    setStartX(e.pageX - sliderRef.current.offsetLeft);
    setScrollLeft(sliderRef.current.scrollLeft);
  };

  const handleMouseUpOrLeave = () => {
    setIsDown(false);
    if(sliderRef.current) {
        sliderRef.current.classList.remove('cursor-grabbing');
        sliderRef.current.classList.add('cursor-grab');
    }
  };

  const handleMouseMove = (e) => {
    if (!isDown) return; 
    e.preventDefault(); 
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 2; 
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section className="bg-blue-50/50 py-20 relative select-none"> 
      <style>{`.hide-scrollbar::-webkit-scrollbar { display: none; } .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }`}</style>

      <div className="container mx-auto px-4 relative z-10">
        
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">{showTitle}</h2>
            <div className="w-24 h-1.5 bg-orange-500 mx-auto rounded-full"></div>
            {showSubtitle && <p className="text-gray-500 mt-5 text-lg">{showSubtitle}</p>}
        </div>

        <div className="relative group px-4">
            <div 
                ref={sliderRef}
                className="flex gap-6 overflow-x-auto hide-scrollbar cursor-grab active:cursor-grabbing py-8 px-2 -mx-2 snap-x snap-mandatory md:snap-none"
                onMouseDown={handleMouseDown}
                onMouseLeave={handleMouseUpOrLeave}
                onMouseUp={handleMouseUpOrLeave}
                onMouseMove={handleMouseMove}
            >
                {showItems.map((item, index) => (
                    <div key={index} className="min-w-[280px] md:min-w-[340px] bg-white rounded-2xl shadow-[0_4px_20px_-5px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_30px_-10px_rgba(0,0,0,0.15)] transition-all duration-300 flex-shrink-0 transform hover:-translate-y-2 border border-gray-100 snap-center">
                        <div className="h-56 overflow-hidden rounded-t-2xl pointer-events-none relative group/img">
                            <img src={item.img} alt={item.title} className="w-full h-full object-cover transform group-hover/img:scale-110 transition duration-700" />
                            <div className="absolute inset-0 bg-black/10 group-hover/img:bg-black/0 transition"></div>
                        </div>
                        <div className="p-6 text-center pointer-events-none">
                            <h3 className="text-xl font-bold text-gray-800 mb-3">{item.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">{item.desc}</p>
                        </div>
                        <div className="pb-8 text-center px-6">
                            <button className="text-blue-600 font-semibold border-2 border-blue-100 px-6 py-2 rounded-full text-sm hover:bg-blue-600 hover:text-white hover:border-transparent transition-all duration-300 w-full md:w-auto active:scale-95">
                                ดูรายละเอียด
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="md:hidden text-center text-gray-400 text-sm mt-4 animate-pulse">
                ← เลื่อนเพื่อดูเพิ่มเติม →
            </div>
        </div>
      </div>
    </section>
  );
};

export default RenovationSection;