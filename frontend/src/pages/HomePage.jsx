import React from 'react';

// Import Components
import Navbar from '../components/home/Navbar';
import HeroSection from '../components/home/HeroSection';
import ServiceSection from '../components/home/ServiceSection';
import HouseModelSection from '../components/home/HouseModelSection';
import RenovationSection from '../components/home/RenovationSection';
import EvaluationBanner from '../components/home/EvaluationBanner';
import ValuationSection from '../components/home/ValuationSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import Footer from '../components/home/Footer';
import { Link } from 'react-router-dom';
import { ChevronRight, Images, HelpCircle, Package } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="font-sans bg-white">
      <Navbar />
      <HeroSection />
      <ServiceSection />
      <HouseModelSection />
      <RenovationSection />

      {/* == Quick Links Banner (E-commerce style) == */}
      <section className="py-12 bg-gradient-to-r from-slate-900 to-blue-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link to="/portfolio" className="group flex items-center gap-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl p-5 text-white transition-all hover:scale-[1.02]">
              <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center">
                <Images size={22} className="text-orange-400" />
              </div>
              <div className="flex-1">
                <p className="font-bold">ดูผลงานของเรา</p>
                <p className="text-blue-200 text-xs">500+ โปรเจกต์สำเร็จ</p>
              </div>
              <ChevronRight size={16} className="text-blue-300 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/faq" className="group flex items-center gap-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl p-5 text-white transition-all hover:scale-[1.02]">
              <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                <HelpCircle size={22} className="text-green-400" />
              </div>
              <div className="flex-1">
                <p className="font-bold">FAQ คำถามที่พบบ่อย</p>
                <p className="text-blue-200 text-xs">ตอบทุกข้อสงสัย</p>
              </div>
              <ChevronRight size={16} className="text-blue-300 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/my-requests" className="group flex items-center gap-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl p-5 text-white transition-all hover:scale-[1.02]">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                <Package size={22} className="text-purple-400" />
              </div>
              <div className="flex-1">
                <p className="font-bold">ติดตามสถานะงาน</p>
                <p className="text-blue-200 text-xs">เช็คความคืบหน้าได้ตลอด</p>
              </div>
              <ChevronRight size={16} className="text-blue-300 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <EvaluationBanner />
      <ValuationSection />
      <Footer />
    </div>
  );
};

export default HomePage;