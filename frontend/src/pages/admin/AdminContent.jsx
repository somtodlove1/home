import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Globe, Home, Info, Save, Plus, Trash2, Eye } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const TABS = [
    { id: 'general', label: 'ข้อมูลติดต่อ', icon: Globe, color: 'emerald' },
    { id: 'home', label: 'หน้าแรก', icon: Home, color: 'orange' },
    { id: 'about', label: 'เกี่ยวกับเรา', icon: Info, color: 'blue' },
];

const AdminContent = () => {
    const [activeTab, setActiveTab] = useState('general');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // ===== State: Contact Info =====
    const [contactInfo, setContactInfo] = useState({
        phone: '094-507-6062',
        line: '@PG888',
        email: 'toflo@gmail.com',
        address: 'ถนน มิตรไมตรี ตำบล บางเมืองใหม่ อำเภอเมืองสมุทรปราการ สมุทรปราการ 10270',
        facebook: 'ก่อสร้าง สิทธิทองคำดี-โอสือทีม',
        company_name: 'ก่อสร้าง สิทธิทองคำดี',
        company_slogan: 'สร้างบ้าน ซ่อมบ้าน ต่อเติม ครบจบในที่เดียว',
    });

    // ===== State: Home Hero =====
    const [homeHero, setHomeHero] = useState({
        subtitle: 'บริษัท รับเหมาก่อสร้างครบวงจร',
        title: 'สิทธิทองคำดี',
        title2: 'ก่อสร้าง',
        tagline: '"มุ่งเน้นคุณภาพ ใส่ใจทุกรายละเอียด เพื่อความพึงพอใจสูงสุดของคุณ"',
        bg_image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80',
    });

    // ===== State: Renovation Services =====
    const [renovationServices, setRenovationServices] = useState([
        { title: "ต่อเติมครัวไทย", desc: "โครงสร้างแข็งแรง ลงเข็มไมโครไพล์", img: "https://images.unsplash.com/photo-1556912173-3db996ea0622?w=500&q=80" },
        { title: "รีโนเวทห้องน้ำ", desc: "ปูกระเบื้องใหม่ เปลี่ยนสุขภัณฑ์", img: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=500&q=80" },
        { title: "กั้นห้องกระจก", desc: "เพิ่มพื้นที่ใช้สอย", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500&q=80" },
        { title: "ทำโรงจอดรถ", desc: "หลังคาไวนิล เมทัลชีท", img: "https://images.unsplash.com/photo-1595846519845-68e298c2edd8?w=500&q=80" },
        { title: "ทาสีบ้านใหม่", desc: "สีเกรดพรีเมียม ติดทนนาน", img: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=500&q=80" },
    ]);

    // ===== State: About =====
    const [aboutData, setAboutData] = useState({
        title: "Integrity in Every",
        highlight: "Square Meter",
        thTitle: "สิทธิทองคำดี ก่อสร้าง (โอเสือกิม)",
        description: "กว่า 50 ปีที่เรายึดถือความซื่อสัตย์เป็นที่ตั้ง เราส่งมอบงานก่อสร้างที่มีคุณภาพสูงสุด...",
        years: "50+",
        projects: "150+",
        warranty: "100%",
    });
    const [gallery, setGallery] = useState([
        { id: 1, title: 'ครัวโมเดิร์น', url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=400' },
        { id: 2, title: 'โครงสร้างเหล็ก', url: 'https://images.unsplash.com/photo-1632759145351-1d592919f522?q=80&w=400' },
        { id: 3, title: 'งานพื้นไม้', url: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=400' },
    ]);

    // ===== Fetch all configs on mount =====
    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get(`${API}/configs`);
                const c = res.data.data || {};
                if (c.contact_info) setContactInfo(prev => ({ ...prev, ...c.contact_info }));
                if (c.home_hero) setHomeHero(prev => ({ ...prev, ...c.home_hero }));
                if (c.renovation_services) setRenovationServices(c.renovation_services);
                if (c.about_content) setAboutData(prev => ({ ...prev, ...c.about_content }));
                if (c.about_gallery) setGallery(c.about_gallery);
            } catch (err) {
                console.error("Error fetching configs:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // ===== Save all configs =====
    const handleSave = async () => {
        setSaving(true);
        try {
            await axios.post(`${API}/configs`, {
                contact_info: contactInfo,
                home_hero: homeHero,
                renovation_services: renovationServices,
                about_content: aboutData,
                about_gallery: gallery,
            });
            alert("บันทึกสำเร็จ! เนื้อหาจะอัปเดตในหน้าเว็บทันที");
        } catch (err) {
            alert("บันทึกไม่สำเร็จ: " + (err.response?.data?.message || err.message));
        } finally {
            setSaving(false);
        }
    };

    // ===== Helpers =====
    const addGalleryImage = () => {
        const url = prompt("วาง URL รูปภาพ:");
        const title = prompt("ชื่อรูปภาพ:");
        if (url && title) setGallery([...gallery, { id: Date.now(), title, url }]);
    };

    const addRenovationService = () => {
        const title = prompt("ชื่อบริการ:");
        const desc = prompt("คำอธิบาย:");
        const img = prompt("URL รูปภาพ:");
        if (title) setRenovationServices([...renovationServices, { title, desc: desc || '', img: img || '' }]);
    };

    if (loading) return <div className="flex items-center justify-center h-64 text-slate-400">กำลังโหลด...</div>;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <p className="text-slate-500">จัดการเนื้อหาทั้งหมดของเว็บไซต์ในที่เดียว</p>
                </div>
                <button onClick={handleSave} disabled={saving}
                    className="flex items-center gap-2 px-8 py-2.5 rounded-xl bg-blue-600 text-white font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 text-sm disabled:opacity-60">
                    <Save size={16} />
                    {saving ? 'กำลังบันทึก...' : 'บันทึกทั้งหมด'}
                </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 bg-white rounded-2xl p-1.5 shadow-sm border border-slate-100">
                {TABS.map(tab => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                        <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all
                            ${isActive ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}>
                            <Icon size={16} />
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {/* ==================== TAB: GENERAL (Contact Info) ==================== */}
            {activeTab === 'general' && (
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 space-y-6">
                    <SectionHeader title="ข้อมูลติดต่อ (แสดงใน Footer + หน้า Contact)" color="emerald" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <InputField label="ชื่อบริษัท" name="company_name" value={contactInfo.company_name} onChange={e => setContactInfo({ ...contactInfo, company_name: e.target.value })} />
                        <InputField label="สโลแกน" name="company_slogan" value={contactInfo.company_slogan} onChange={e => setContactInfo({ ...contactInfo, company_slogan: e.target.value })} />
                        <InputField label="เบอร์โทรศัพท์" name="phone" value={contactInfo.phone} onChange={e => setContactInfo({ ...contactInfo, phone: e.target.value })} />
                        <InputField label="LINE ID" name="line" value={contactInfo.line} onChange={e => setContactInfo({ ...contactInfo, line: e.target.value })} />
                        <InputField label="อีเมล" name="email" value={contactInfo.email} onChange={e => setContactInfo({ ...contactInfo, email: e.target.value })} />
                        <InputField label="Facebook" name="facebook" value={contactInfo.facebook} onChange={e => setContactInfo({ ...contactInfo, facebook: e.target.value })} />
                        <div className="md:col-span-2">
                            <label className="text-xs font-black uppercase text-slate-400 tracking-widest block mb-2">ที่อยู่</label>
                            <textarea name="address" rows="2" value={contactInfo.address} onChange={e => setContactInfo({ ...contactInfo, address: e.target.value })}
                                className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none" />
                        </div>
                    </div>
                </div>
            )}

            {/* ==================== TAB: HOME ==================== */}
            {activeTab === 'home' && (
                <div className="space-y-8">
                    {/* Hero Banner */}
                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 space-y-6">
                        <SectionHeader title="Hero Banner (ส่วนบนสุดหน้าแรก)" color="orange" />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <InputField label="หัวข้อรอง" name="subtitle" value={homeHero.subtitle} onChange={e => setHomeHero({ ...homeHero, subtitle: e.target.value })} />
                            <InputField label="URL รูปพื้นหลัง" name="bg_image" value={homeHero.bg_image} onChange={e => setHomeHero({ ...homeHero, bg_image: e.target.value })} />
                            <InputField label="ชื่อบริษัท (สีน้ำเงิน)" name="title" value={homeHero.title} onChange={e => setHomeHero({ ...homeHero, title: e.target.value })} />
                            <InputField label="ชื่อบริษัท (ต่อ)" name="title2" value={homeHero.title2} onChange={e => setHomeHero({ ...homeHero, title2: e.target.value })} />
                            <div className="md:col-span-2">
                                <InputField label="คำโปรย" name="tagline" value={homeHero.tagline} onChange={e => setHomeHero({ ...homeHero, tagline: e.target.value })} />
                            </div>
                        </div>
                        {/* Preview */}
                        {homeHero.bg_image && (
                            <div className="relative rounded-2xl overflow-hidden h-40 mt-4">
                                <img src={homeHero.bg_image} alt="preview" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-transparent flex items-center pl-8">
                                    <div>
                                        <p className="text-blue-300 text-xs uppercase tracking-wider">{homeHero.subtitle}</p>
                                        <p className="text-white text-2xl font-bold"><span className="text-blue-400">{homeHero.title}</span> {homeHero.title2}</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Renovation Services */}
                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 space-y-6">
                        <div className="flex justify-between items-center">
                            <SectionHeader title="บริการรีโนเวท (Slider หน้าแรก)" color="orange" />
                            <button onClick={addRenovationService} className="flex items-center gap-1 text-orange-600 font-bold text-sm hover:underline">
                                <Plus size={14} /> เพิ่มบริการ
                            </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {renovationServices.map((svc, idx) => (
                                <div key={idx} className="bg-slate-50 rounded-2xl p-4 relative group">
                                    {svc.img && <img src={svc.img} alt="" className="w-full h-32 object-cover rounded-xl mb-3" />}
                                    <input value={svc.title} onChange={e => {
                                        const arr = [...renovationServices]; arr[idx].title = e.target.value; setRenovationServices(arr);
                                    }} className="w-full bg-white rounded-lg p-2 text-sm font-bold mb-1 outline-none focus:ring-1 focus:ring-orange-400" placeholder="ชื่อบริการ" />
                                    <input value={svc.desc} onChange={e => {
                                        const arr = [...renovationServices]; arr[idx].desc = e.target.value; setRenovationServices(arr);
                                    }} className="w-full bg-white rounded-lg p-2 text-xs text-slate-500 outline-none focus:ring-1 focus:ring-orange-400 mb-1" placeholder="คำอธิบาย" />
                                    <input value={svc.img} onChange={e => {
                                        const arr = [...renovationServices]; arr[idx].img = e.target.value; setRenovationServices(arr);
                                    }} className="w-full bg-white rounded-lg p-2 text-[10px] text-slate-400 outline-none focus:ring-1 focus:ring-orange-400" placeholder="URL รูปภาพ" />
                                    <button onClick={() => {
                                        if (window.confirm("ลบบริการนี้?")) setRenovationServices(renovationServices.filter((_, i) => i !== idx));
                                    }} className="absolute top-2 right-2 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Trash2 size={12} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* ==================== TAB: ABOUT  ==================== */}
            {activeTab === 'about' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-8 space-y-8">
                        {/* Text Content */}
                        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 space-y-6">
                            <SectionHeader title="เนื้อหาหลัก (Header & Description)" color="blue" />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <InputField label="Title (EN)" name="title" value={aboutData.title} onChange={e => setAboutData({ ...aboutData, title: e.target.value })} />
                                <InputField label="Title Highlight" name="highlight" value={aboutData.highlight} onChange={e => setAboutData({ ...aboutData, highlight: e.target.value })} />
                                <div className="md:col-span-2">
                                    <InputField label="หัวข้อภาษาไทย" name="thTitle" value={aboutData.thTitle} onChange={e => setAboutData({ ...aboutData, thTitle: e.target.value })} />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="text-xs font-black uppercase text-slate-400 tracking-widest block mb-2">คำบรรยาย</label>
                                    <textarea name="description" rows="3" value={aboutData.description} onChange={e => setAboutData({ ...aboutData, description: e.target.value })}
                                        className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none" />
                                </div>
                                <InputField label="ประสบการณ์ (ปี)" name="years" value={aboutData.years} onChange={e => setAboutData({ ...aboutData, years: e.target.value })} />
                                <InputField label="จำนวนโครงการ" name="projects" value={aboutData.projects} onChange={e => setAboutData({ ...aboutData, projects: e.target.value })} />
                                <InputField label="การรับประกัน" name="warranty" value={aboutData.warranty} onChange={e => setAboutData({ ...aboutData, warranty: e.target.value })} />
                            </div>
                        </div>

                        {/* Gallery */}
                        <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 space-y-6">
                            <div className="flex justify-between items-center">
                                <SectionHeader title="รูปภาพผลงาน" color="blue" />
                                <button onClick={addGalleryImage} className="flex items-center gap-1 text-blue-600 font-bold text-sm hover:underline">
                                    <Plus size={14} /> เพิ่มรูปภาพ
                                </button>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {gallery.map(item => (
                                    <div key={item.id} className="relative group aspect-square rounded-2xl overflow-hidden bg-slate-100">
                                        <img src={item.url} alt="" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                                        <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-4">
                                            <p className="text-white text-xs font-bold text-center">{item.title}</p>
                                            <button onClick={() => { if (window.confirm("ลบรูปนี้?")) setGallery(gallery.filter(g => g.id !== item.id)); }}
                                                className="bg-red-500 text-white px-3 py-1 rounded-full text-[10px] font-bold">ลบออก</button>
                                        </div>
                                    </div>
                                ))}
                                <button onClick={addGalleryImage} className="aspect-square border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center gap-2 text-slate-400 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-all">
                                    <Plus size={20} />
                                    <span className="text-xs font-bold">เพิ่มรูป</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right: Live Preview */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-10 space-y-4">
                            <div className="flex items-center gap-2 text-slate-400">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                <span className="text-xs font-black uppercase tracking-[0.15em]">Preview</span>
                            </div>
                            <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
                                <div className="bg-slate-900 p-6 pt-8">
                                    <div className="w-8 h-0.5 bg-blue-500 mb-3 rounded-full"></div>
                                    <h4 className="text-white font-bold text-lg leading-tight">
                                        {aboutData.title} <br />
                                        <span className="text-blue-400 italic text-base">{aboutData.highlight}</span>
                                    </h4>
                                    <p className="text-slate-400 text-[10px] mt-2">{aboutData.thTitle}</p>
                                </div>
                                <div className="p-6">
                                    <p className="text-[10px] text-slate-500 leading-relaxed line-clamp-3 italic mb-4 border-l-2 border-slate-100 pl-3">
                                        "{aboutData.description}"
                                    </p>
                                    <div className="grid grid-cols-3 gap-3">
                                        <div><p className="text-sm font-black text-slate-900">{aboutData.years}</p><p className="text-[8px] text-slate-400 uppercase">Exp</p></div>
                                        <div><p className="text-sm font-black text-slate-900">{aboutData.projects}</p><p className="text-[8px] text-slate-400 uppercase">Done</p></div>
                                        <div><p className="text-sm font-black text-blue-600">{aboutData.warranty}</p><p className="text-[8px] text-slate-400 uppercase">WARRANTY</p></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// ===== Reusable Sub-Components =====
const SectionHeader = ({ title, color = 'blue' }) => (
    <div className="flex items-center gap-3">
        <div className={`w-1.5 h-8 bg-${color}-600 rounded-full`}></div>
        <h2 className="text-lg font-bold text-slate-900">{title}</h2>
    </div>
);

const InputField = ({ label, name, value, onChange }) => (
    <div>
        <label className="text-xs font-black uppercase text-slate-400 tracking-widest block mb-2">{label}</label>
        <input name={name} value={value} onChange={onChange}
            className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm" />
    </div>
);

export default AdminContent;
