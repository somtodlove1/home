import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Settings, LogOut, ChevronLeft, ChevronRight, Home, ClipboardList, Users, Building2, Star, Images, HelpCircle } from 'lucide-react';

const menuItems = [
    { path: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/admin/requests', icon: ClipboardList, label: 'คำขอบริการ' },
    { path: '/admin/houses', icon: Building2, label: 'แบบบ้าน' },
    { path: '/admin/testimonials', icon: Star, label: 'รีวิวลูกค้า' },
    { path: '/admin/portfolio', icon: Images, label: 'ผลงาน' },
    { path: '/admin/faq', icon: HelpCircle, label: 'FAQ' },
    { path: '/admin/users', icon: Users, label: 'ผู้ใช้' },
    { path: '/admin/about', icon: Settings, label: 'เนื้อหาเว็บ' },
];


const AdminLayout = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [collapsed, setCollapsed] = useState(false);

    const user = JSON.parse(localStorage.getItem('user'));

    const handleLogout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('role');
        navigate('/login');
    };

    // หา label ของหน้าปัจจุบัน
    const currentPage = menuItems.find(m => m.path === location.pathname) || menuItems[0];

    return (
        <div className="flex h-screen bg-slate-100 font-sans">

            {/* ==================== SIDEBAR ==================== */}
            <aside
                className={`bg-slate-900 text-white flex flex-col transition-all duration-300 ease-in-out flex-shrink-0 ${collapsed ? 'w-[72px]' : 'w-64'
                    }`}
            >
                {/* Logo */}
                <div className="flex items-center gap-3 px-5 py-6 border-b border-slate-700/50">
                    <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-lg font-black flex-shrink-0">
                        S
                    </div>
                    {!collapsed && (
                        <div className="overflow-hidden">
                            <p className="text-sm font-bold leading-none tracking-tight">SITTITHONGKAMDE</p>
                            <p className="text-[10px] text-slate-400 tracking-widest uppercase mt-0.5">Admin Panel</p>
                        </div>
                    )}
                </div>

                {/* Menu Items */}
                <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200
                  ${isActive
                                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                                        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                    }
                `}
                                title={collapsed ? item.label : ''}
                            >
                                <Icon size={20} className="flex-shrink-0" />
                                {!collapsed && <span>{item.label}</span>}
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom Actions */}
                <div className="px-3 pb-4 space-y-1">
                    <Link
                        to="/"
                        className="flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-all"
                        title={collapsed ? 'กลับหน้าเว็บ' : ''}
                    >
                        <Home size={20} className="flex-shrink-0" />
                        {!collapsed && <span>กลับหน้าเว็บ</span>}
                    </Link>

                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all"
                        title={collapsed ? 'ออกจากระบบ' : ''}
                    >
                        <LogOut size={20} className="flex-shrink-0" />
                        {!collapsed && <span>ออกจากระบบ</span>}
                    </button>
                </div>

                {/* Collapse Toggle */}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="border-t border-slate-700/50 py-3 flex justify-center text-slate-500 hover:text-white transition-colors"
                >
                    {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                </button>
            </aside>

            {/* ==================== MAIN CONTENT ==================== */}
            <div className="flex-1 flex flex-col overflow-hidden">

                {/* Top Bar */}
                <header className="bg-white border-b border-slate-200 px-6 lg:px-10 py-4 flex justify-between items-center flex-shrink-0">
                    <div>
                        <h1 className="text-lg font-bold text-slate-800">{currentPage.label}</h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-bold text-slate-700">{user?.email || 'Admin'}</p>
                            <p className="text-xs text-slate-400">ผู้ดูแลระบบ</p>
                        </div>
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md">
                            {user?.email?.charAt(0)?.toUpperCase() || 'A'}
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-6 lg:p-10">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
