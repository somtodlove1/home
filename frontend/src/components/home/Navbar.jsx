import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // State
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const dropdownRef = useRef(null);

  // 1. Scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 3. Reset menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsDropdownOpen(false);
  }, [location]);

  const isActive = (path) => location.pathname === path;
  
  // เช็คว่าอยู่ในหน้าบริการหรือไม่
  const isServiceActive = location.pathname.includes('/repair') || 
                          location.pathname.includes('/construction') || 
                          location.pathname.includes('/renovate') ||
                          location.pathname.includes('/evaluation');

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-sans
      ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-white py-4 border-b border-gray-100'}
    `}
    >
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        
        {/* --- 1. LOGO --- */}
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => navigate('/')}
        >
          <div className="w-10 h-10 bg-blue-900 text-white rounded flex items-center justify-center text-xl font-bold">
            S
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold text-gray-800 leading-none uppercase tracking-tight">
              Sittithongkamde
            </span>
            <span className="text-[10px] text-gray-400 tracking-wider uppercase mt-1">
              Building Contractor
            </span>
          </div>
        </div>

        {/* --- 2. DESKTOP MENU --- */}
        <div className="hidden lg:flex items-center gap-10">
          
          <Link to="/" className={`text-sm font-medium transition-colors ${isActive('/') ? 'text-blue-900 font-bold' : 'text-gray-500 hover:text-blue-900'}`}>
            หน้าแรก
          </Link>

          {/* Dropdown */}
          <div className="relative h-full flex items-center" ref={dropdownRef}>
            <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)} 
                className={`flex items-center gap-1 text-sm font-medium transition-colors focus:outline-none
                ${isDropdownOpen || isServiceActive ? 'text-blue-900 font-bold' : 'text-gray-500 hover:text-blue-900'}`}
            >
              <span>บริการของเรา</span>
              <svg xmlns="http://www.w3.org/2000/svg" className={`h-3 w-3 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown Content */}
            <div className={`absolute top-full left-1/2 -translate-x-1/2 pt-4 w-56 transition-all duration-200 origin-top
                ${isDropdownOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}
            `}>
                <div className="bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden py-2">
                    <Link to="/repair" className="block px-6 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-blue-900 transition-colors">
                        บริการซ่อมแซม
                    </Link>
                    <Link to="/construction" className="block px-6 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-blue-900 transition-colors">
                        รับสร้างบ้านใหม่
                    </Link>
                    <Link to="/renovate" className="block px-6 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-blue-900 transition-colors">
                        รีโนเวท & ต่อเติม
                    </Link>
                    <div className="h-px bg-gray-100 my-1 mx-4"></div>
                    <Link to="/evaluation" className="block px-6 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-blue-900 transition-colors">
                        บริการประเมินราคา
                    </Link>
                </div>
            </div>
          </div>

          {/* ✅ แก้ไขจุดที่ 1: เปลี่ยนจาก a href เป็น Link to และเพิ่ม Active State */}
          <Link to="/about" className={`text-sm font-medium transition-colors ${isActive('/about') ? 'text-blue-900 font-bold' : 'text-gray-500 hover:text-blue-900'}`}>
            เกี่ยวกับเรา
          </Link>

          <Link to="/contact" className={`text-sm font-medium transition-colors ${isActive('/contact') ? 'text-blue-900 font-bold' : 'text-gray-500 hover:text-blue-900'}`}>
            ติดต่อเรา
          </Link>
        </div>

        {/* --- 3. RIGHT ACTIONS --- */}
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/login')} className="hidden md:flex text-sm font-bold text-gray-600 hover:text-blue-900 transition-colors">
              เข้าสู่ระบบ
          </button>

          {/* Hamburger (Mobile) */}
          <button 
            className="lg:hidden text-gray-800 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               {isMobileMenuOpen ? (
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
               ) : (
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
               )}
             </svg>
          </button>
        </div>

      </div>

      {/* --- 4. MOBILE MENU --- */}
      <div 
        className={`lg:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-lg transition-all duration-300 overflow-hidden
        ${isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}
        `}
      >
        <div className="flex flex-col py-4 px-6 space-y-1">
            <Link to="/" className="py-3 text-gray-700 font-medium hover:text-blue-900 border-b border-gray-50">หน้าแรก</Link>
            
            <div className="py-2">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">บริการ</span>
                <div className="flex flex-col space-y-3 pl-2">
                    <Link to="/repair" className="text-gray-600 hover:text-blue-900 text-sm">บริการซ่อมแซม</Link>
                    <Link to="/construction" className="text-gray-600 hover:text-blue-900 text-sm">รับสร้างบ้านใหม่</Link>
                    <Link to="/renovate" className="text-gray-600 hover:text-blue-900 text-sm">รีโนเวท & ต่อเติม</Link>
                    <Link to="/evaluation" className="text-gray-600 hover:text-blue-900 text-sm font-medium text-blue-800/80">บริการประเมินราคา</Link>
                </div>
            </div>

            {/* ✅ แก้ไขจุดที่ 2: เปลี่ยน href='#about' เป็น Link to='/about' */}
            <Link to="/about" className="py-3 text-gray-700 font-medium hover:text-blue-900 border-b border-gray-50">เกี่ยวกับเรา</Link>
            
            <Link to="/contact" className="py-3 text-gray-700 font-medium hover:text-blue-900">ติดต่อเรา</Link>
            
            <div className="pt-4 mt-2 border-t border-gray-100">
                <button onClick={() => navigate('/login')} className="w-full bg-gray-900 text-white py-3 rounded text-sm font-medium hover:bg-gray-800 transition">
                    เข้าสู่ระบบ
                </button>
            </div>
        </div>
      </div>

    </nav>
  );
};

export default Navbar;