import React, { useEffect } from 'react';
import Navbar from '../components/home/Navbar';
import Footer from '../components/home/Footer';
import RenovationSection from '../components/home/RenovationSection'; 
import EvaluationSection from '../components/common/EvaluationSection';

const RepairPage = () => {
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="font-sans bg-gray-50">
        
        <Navbar />

        {/* ================= SECTION 1: HEADER & BLUE BOX ================= */}
        <section className="bg-white pt-[100px] pb-20 px-4">
            <div className="container mx-auto max-w-6xl">
                
                {/* 1.1 Logo & Headline Text */}
                <div className="text-center mb-12">
                    <div className="flex items-center justify-center gap-3 mb-8">
                        <span className="text-7xl font-bold text-blue-800 leading-none">S</span>
                        <div className="text-left flex flex-col justify-center">
                            <h2 className="text-xl font-bold text-gray-800 uppercase tracking-wide border-b-2 border-blue-800 pb-1 leading-none">Sittithongkamde</h2>
                            <p className="text-[10px] md:text-xs font-bold text-gray-500 tracking-[0.2em] uppercase mt-1">Building Contractor</p>
                        </div>
                    </div>

                    <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-6 leading-relaxed">
                        ก้าวนำทุกบริการงานซ่อมแซมสำหรับภาคธุรกิจ <br className="hidden md:block"/>
                        โดยทีมช่างผู้เชี่ยวชาญมาตรฐานสากล
                    </h1>
                    <p className="text-gray-500 text-sm md:text-base max-w-3xl mx-auto leading-relaxed">
                        ผู้นำด้านการดูแลจัดการงานซ่อมที่มีคุณภาพ ช่วยดูแลตั้งแต่ต้นจนจบ <br className="hidden md:block"/>
                        เพื่อให้ธุรกิจดำเนินงานได้อย่างมั่นคงและมีประสิทธิภาพสูงสุด โดยทีมช่างและวิศวกรผู้เชี่ยวชาญ
                    </p>
                </div>

                {/* 1.2 Blue Box Feature */}
                <div className="bg-[#0F4C81] rounded-[30px] p-8 md:p-12 shadow-xl relative overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative z-10">
                        
                        {/* Card 1 */}
                        <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:scale-105 transition-transform duration-300 flex flex-col items-center justify-center h-48 md:h-56">
                            <div className="mb-4 p-3 bg-red-100 rounded-full w-16 h-16 flex items-center justify-center text-3xl">
                                {/* ใช้ Emoji แทนไอคอน */}
                                👷
                            </div>
                            <h3 className="text-xl font-bold text-[#0F4C81]">ทีมงานคุณภาพ</h3>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:scale-105 transition-transform duration-300 flex flex-col items-center justify-center h-48 md:h-56">
                            <div className="mb-4 p-3 bg-yellow-100 rounded-full w-16 h-16 flex items-center justify-center text-3xl">
                                {/* ใช้ Emoji แทนไอคอน */}
                                💰
                            </div>
                            <h3 className="text-xl font-bold text-[#0F4C81]">ราคามาตรฐาน</h3>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white rounded-2xl p-6 text-center shadow-lg hover:scale-105 transition-transform duration-300 flex flex-col items-center justify-center h-48 md:h-56">
                            <div className="mb-4 p-3 bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center text-3xl">
                                {/* ใช้ Emoji แทนไอคอน */}
                                📋
                            </div>
                            <h3 className="text-xl font-bold text-[#0F4C81]">ทำงานเป็นระบบ</h3>
                        </div>

                    </div>
                </div>

            </div>
        </section>

        {/* ================= SECTION 2: SLIDER (Renovation) ================= */}
        <div className="bg-white pt-10 pb-20">
            <RenovationSection /> 
        </div>
        
             <EvaluationSection />


        <Footer />
        
    </div>
  );
};

export default RepairPage;