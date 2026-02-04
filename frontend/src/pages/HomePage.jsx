import React from 'react';

// Import Components
import Navbar from '../components/home/Navbar';
import HeroSection from '../components/home/HeroSection';
import ServiceSection from '../components/home/ServiceSection';     
import HouseModelSection from '../components/home/HouseModelSection'; 
import RenovationSection from '../components/home/RenovationSection'; // 👈 ตัวแม่พิมพ์
import EvaluationBanner from '../components/home/EvaluationBanner';
import ValuationSection from '../components/home/ValuationSection';
import Footer from '../components/home/Footer';

const HomePage = () => {

  // ✅ 1. เตรียมข้อมูลที่จะให้โชว์ (รูป, ข้อความ)
  const homeRenovationData = [
    { title: "ต่อเติมครัวไทย", desc: "โครงสร้างแข็งแรง ลงเข็มไมโครไพล์", img: "https://images.unsplash.com/photo-1556912173-3db996ea0622?w=500&q=80" },
    { title: "รีโนเวทห้องน้ำ", desc: "ปูกระเบื้องใหม่ เปลี่ยนสุขภัณฑ์", img: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=500&q=80" },
    { title: "กั้นห้องกระจก", desc: "เพิ่มพื้นที่ใช้สอยในบ้าน", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500&q=80" },
    { title: "ทำโรงจอดรถ", desc: "หลังคาไวนิล เมทัลชีท", img: "https://images.unsplash.com/photo-1595846519845-68e298c2edd8?w=500&q=80" },
    { title: "ทาสีบ้านใหม่", desc: "ใช้สีเกรดพรีเมียม ติดทนนาน", img: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=500&q=80" },
  ];

  return (
    <div className="font-sans bg-white"> 
        <Navbar />
        <HeroSection />
        <ServiceSection />
        <HouseModelSection />
        
        {/* ✅ 2. เรียกใช้และส่งข้อมูลเข้าไป */}
        <RenovationSection />

        <EvaluationBanner />
        <ValuationSection />
        <Footer />
    </div>
  )
}

export default HomePage;