import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // State
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const dropdownRef = useRef(null);
  const userMenuRef = useRef(null);

  // ดึงข้อมูล user จาก localStorage
  const user = JSON.parse(localStorage.getItem('user'));
  const role = localStorage.getItem('role');
  const isLoggedIn = !!user;

  // 1. Scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 2. Click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 3. Reset menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsDropdownOpen(false);
    setIsUserMenuOpen(false);
  }, [location]);

  const isActive = (path) => location.pathname === path;

  const isServiceActive = location.pathname.includes('/repair') ||
    location.pathname.includes('/construction') ||
    location.pathname.includes('/renovate') ||
    location.pathname.includes('/evaluation');

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    navigate('/login');
  };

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

          <Link to="/about" className={`text-sm font-medium transition-colors ${isActive('/about') ? 'text-blue-900 font-bold' : 'text-gray-500 hover:text-blue-900'}`}>
            เกี่ยวกับเรา
          </Link>

          <Link to="/portfolio" className={`text-sm font-medium transition-colors ${isActive('/portfolio') ? 'text-blue-900 font-bold' : 'text-gray-500 hover:text-blue-900'}`}>
            ผลงาน
          </Link>

          <Link to="/houses" className={`text-sm font-medium transition-colors ${isActive('/houses') ? 'text-blue-900 font-bold' : 'text-gray-500 hover:text-blue-900'}`}>
            แบบบ้าน
          </Link>

          <Link to="/contact" className={`text-sm font-medium transition-colors ${isActive('/contact') ? 'text-blue-900 font-bold' : 'text-gray-500 hover:text-blue-900'}`}>
            ติดต่อเรา
          </Link>
        </div>

        {/* --- 3. RIGHT ACTIONS --- */}
        <div className="flex items-center gap-4">

          {isLoggedIn ? (
            /* === ถ้า Login แล้ว === */
            <div className="relative hidden md:block" ref={userMenuRef}>
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-sm">
                  {user?.email?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-gray-700 leading-none">{user?.email || 'User'}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">{role === 'admin' ? 'ผู้ดูแลระบบ' : 'สมาชิก'}</p>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-3 w-3 text-gray-400 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* User Dropdown */}
              <div className={`absolute top-full right-0 pt-3 w-56 transition-all duration-200 origin-top-right
                  ${isUserMenuOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}
              `}>
                <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden py-2">
                  {role === 'admin' && (
                    <>
                      <Link to="/admin" className="flex items-center gap-3 px-5 py-3 text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-900 transition-colors">
                        <span>🛠️</span>
                        <span className="font-medium">หลังบ้าน (Admin)</span>
                      </Link>
                      <div className="h-px bg-gray-100 mx-4"></div>
                    </>
                  )}
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-5 py-3 text-sm text-red-500 hover:bg-red-50 transition-colors text-left"
                  >
                    <span>🚪</span>
                    <span className="font-medium">ออกจากระบบ</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* === ถ้ายังไม่ Login === */
            <button onClick={() => navigate('/login')} className="hidden md:flex text-sm font-bold text-gray-600 hover:text-blue-900 transition-colors">
              เข้าสู่ระบบ
            </button>
          )}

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

          <Link to="/about" className="py-3 text-gray-700 font-medium hover:text-blue-900 border-b border-gray-50">เกี่ยวกับเรา</Link>

          <Link to="/contact" className="py-3 text-gray-700 font-medium hover:text-blue-900">ติดต่อเรา</Link>

          <div className="pt-4 mt-2 border-t border-gray-100 space-y-2">
            {isLoggedIn ? (
              <>
                <div className="flex items-center gap-3 py-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {user?.email?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-700">{user?.email}</p>
                    <p className="text-[10px] text-gray-400">{role === 'admin' ? 'ผู้ดูแลระบบ' : 'สมาชิก'}</p>
                  </div>
                </div>
                {role === 'admin' && (
                  <Link to="/admin" className="block w-full bg-blue-900 text-white py-3 rounded text-sm font-medium text-center hover:bg-blue-800 transition">
                    เข้าหลังบ้าน (Admin)
                  </Link>
                )}
                <button onClick={handleLogout} className="w-full bg-red-50 text-red-600 py-3 rounded text-sm font-medium hover:bg-red-100 transition">
                  ออกจากระบบ
                </button>
              </>
            ) : (
              <button onClick={() => navigate('/login')} className="w-full bg-gray-900 text-white py-3 rounded text-sm font-medium hover:bg-gray-800 transition">
                เข้าสู่ระบบ
              </button>
            )}
          </div>
        </div>
      </div>

    </nav>
  );
};

export default Navbar;