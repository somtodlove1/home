import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const HeroSection = () => {
  const [hero, setHero] = useState({
    subtitle: 'บริษัท รับเหมาก่อสร้างครบวงจร',
    title: 'สิทธิทองคำดี',
    title2: 'ก่อสร้าง',
    tagline: '"มุ่งเน้นคุณภาพ ใส่ใจทุกรายละเอียด เพื่อความพึงพอใจสูงสุดของคุณ"',
    bg_image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80',
  });

  useEffect(() => {
    axios.get(`${API}/configs`).then(res => {
      const c = res.data.data || {};
      if (c.home_hero) setHero(prev => ({ ...prev, ...c.home_hero }));
    }).catch(() => { });
  }, []);

  return (
    <section className="relative h-[500px] md:h-[600px] flex items-center overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={hero.bg_image}
          alt="Construction Site"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-l from-slate-900/90 via-slate-900/60 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center items-center md:items-end text-center md:text-right">

        <div className="max-w-2xl">
          <h2 className="text-lg md:text-2xl font-light text-blue-200 mb-2 tracking-wider uppercase">
            {hero.subtitle}
          </h2>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight drop-shadow-md">
            <span className="text-blue-400">{hero.title}</span> {hero.title2}
          </h1>

          <p className="text-base md:text-xl text-gray-200 mb-8 font-light">
            {hero.tagline}
          </p>

          <Link to="/contact">
            <button className="group bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-blue-500/50 transform hover:-translate-y-1">
              ติดต่อเรา
            </button>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;