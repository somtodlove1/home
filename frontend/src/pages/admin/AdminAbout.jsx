import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const AdminAbout = () => {
    const [loading, setLoading] = useState(true);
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

    // 1. Fetch Configs on Mount
    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get(`${API}/configs`);
                const configs = res.data.data || {};

                if (configs.about_content) {
                    setAboutData(prev => ({ ...prev, ...configs.about_content }));
                }
                if (configs.about_gallery) {
                    setGallery(configs.about_gallery);
                }
            } catch (error) {
                console.error("Error fetching configs:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setAboutData({ ...aboutData, [name]: value });
    };

    const removeImage = (id) => {
        if (window.confirm("ยืนยันการลบรูปภาพนี้?")) {
            setGallery(gallery.filter(item => item.id !== id));
        }
    };

    const addImage = () => {
        const url = prompt("กรุณาวาง URL รูปภาพ:");
        const title = prompt("ชื่อรูปภาพ:");
        if (url && title) {
            setGallery([...gallery, { id: Date.now(), title, url }]);
        }
    };

    const handleSave = async () => {
        try {
            await axios.post(`${API}/configs`, {
                about_content: aboutData,
                about_gallery: gallery
            });
            alert("บันทึกข้อมูลสำเร็จ! ข้อมูลถูกอัปเดตไปยังหน้าเว็บแล้ว");
        } catch (error) {
            alert("บันทึกไม่สำเร็จ: " + (error.response?.data?.message || error.message));
        }
    };

    if (loading) return <div className="p-8 text-center text-slate-500">Loading...</div>;

    return (
        <div className="space-y-8">

            {/* Top Actions */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <p className="text-slate-500">ปรับแต่งเนื้อหาหน้า "เกี่ยวกับเรา" และผลงาน</p>
                </div>
                <div className="flex gap-3">
                    <Link to="/about" target="_blank" className="px-6 py-2.5 rounded-xl border border-slate-200 bg-white font-bold text-slate-600 hover:bg-slate-50 transition-all text-sm">
                        ดูหน้าเว็บจริง ↗
                    </Link>
                    <button
                        onClick={handleSave}
                        className="px-8 py-2.5 rounded-xl bg-blue-600 text-white font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 text-sm"
                    >
                        บันทึกการเปลี่ยนแปลง
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                {/* --- Left Column: Editor Forms --- */}
                <div className="lg:col-span-8 space-y-8">

                    {/* Section: Text Content */}
                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-1.5 h-8 bg-blue-600 rounded-full"></div>
                            <h2 className="text-xl font-bold text-slate-900">เนื้อหาหลัก (Header & Description)</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-1">
                                <label className="text-xs font-black uppercase text-slate-400 tracking-widest block mb-2">Title (Part 1)</label>
                                <input name="title" value={aboutData.title} onChange={handleInputChange} className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                            </div>
                            <div className="md:col-span-1">
                                <label className="text-xs font-black uppercase text-slate-400 tracking-widest block mb-2">Title (Highlight)</label>
                                <input name="highlight" value={aboutData.highlight} onChange={handleInputChange} className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all font-serif italic text-blue-600" />
                            </div>
                            <div className="md:col-span-2">
                                <label className="text-xs font-black uppercase text-slate-400 tracking-widest block mb-2">ชื่อหัวข้อภาษาไทย</label>
                                <input name="thTitle" value={aboutData.thTitle} onChange={handleInputChange} className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                            </div>
                            <div className="md:col-span-2">
                                <label className="text-xs font-black uppercase text-slate-400 tracking-widest block mb-2">คำบรรยายบริษัท</label>
                                <textarea name="description" rows="4" value={aboutData.description} onChange={handleInputChange} className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none" />
                            </div>
                            <div>
                                <label className="text-xs font-black uppercase text-slate-400 tracking-widest block mb-2">ประสบการณ์ (ปี)</label>
                                <input name="years" value={aboutData.years} onChange={handleInputChange} className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                            </div>
                            <div>
                                <label className="text-xs font-black uppercase text-slate-400 tracking-widest block mb-2">จำนวนโครงการ</label>
                                <input name="projects" value={aboutData.projects} onChange={handleInputChange} className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                            </div>
                            <div>
                                <label className="text-xs font-black uppercase text-slate-400 tracking-widest block mb-2">การรับประกัน</label>
                                <input name="warranty" value={aboutData.warranty} onChange={handleInputChange} className="w-full bg-slate-50 border-none rounded-2xl p-4 focus:ring-2 focus:ring-blue-500 outline-none transition-all" />
                            </div>
                        </div>
                    </div>

                    {/* Section: Gallery Management */}
                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                        <div className="flex justify-between items-center mb-8">
                            <div className="flex items-center gap-3">
                                <div className="w-1.5 h-8 bg-blue-600 rounded-full"></div>
                                <h2 className="text-xl font-bold text-slate-900">จัดการรูปภาพผลงาน</h2>
                            </div>
                            <button onClick={addImage} className="text-blue-600 font-bold text-sm hover:underline">+ เพิ่มรูปภาพใหม่</button>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                            {gallery.map((item) => (
                                <div key={item.id} className="relative group aspect-square rounded-3xl overflow-hidden bg-slate-100 border border-slate-100">
                                    <img src={item.url} alt="" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3 p-4">
                                        <p className="text-white text-[10px] font-bold text-center uppercase tracking-widest mb-2">{item.title}</p>
                                        <div className="flex gap-2">
                                            <button onClick={() => removeImage(item.id)} className="bg-red-500 text-white px-3 py-1.5 rounded-full text-[10px] font-bold shadow-sm">ลบออก</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <button onClick={addImage} className="aspect-square border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center gap-2 text-slate-400 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-all">
                                <span className="text-2xl">+</span>
                                <span className="text-xs font-bold uppercase tracking-widest">Upload Image</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* --- Right Column: Live Preview --- */}
                <div className="lg:col-span-4">
                    <div className="sticky top-10">
                        <div className="flex items-center gap-2 mb-4 text-slate-400">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <span className="text-xs font-black uppercase tracking-[0.2em]">Real-time Preview</span>
                        </div>

                        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-blue-900/10 overflow-hidden border border-slate-100 transition-all duration-500">
                            {/* Header Preview */}
                            <div className="bg-slate-900 p-8 pt-12">
                                <div className="w-10 h-1 bg-blue-500 mb-4 rounded-full"></div>
                                <h4 className="text-white font-bold text-2xl leading-tight">
                                    {aboutData.title} <br />
                                    <span className="text-blue-400 italic font-serif font-medium text-xl">{aboutData.highlight}</span>
                                </h4>
                                <p className="text-slate-400 text-xs mt-3 font-medium">{aboutData.thTitle}</p>
                            </div>

                            {/* Content Preview */}
                            <div className="p-8">
                                <p className="text-xs text-slate-500 leading-relaxed line-clamp-4 italic mb-8 border-l-2 border-slate-100 pl-4">
                                    "{aboutData.description}"
                                </p>

                                <div className="grid grid-cols-3 gap-4">
                                    <div>
                                        <p className="text-lg font-black text-slate-900 leading-none">{aboutData.years}</p>
                                        <p className="text--[8px] font-bold text-slate-400 uppercase mt-1 tracking-tighter">Experience</p>
                                    </div>
                                    <div>
                                        <p className="text-lg font-black text-slate-900 leading-none">{aboutData.projects}</p>
                                        <p className="text--[8px] font-bold text-slate-400 uppercase mt-1 tracking-tighter">Completed</p>
                                    </div>
                                    <div>
                                        <p className="text-lg font-black text-blue-600 leading-none">{aboutData.warranty}</p>
                                        <p className="text--[8px] font-bold text-slate-400 uppercase mt-1 tracking-tighter">Warranty</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 p-6 bg-blue-900 rounded-3xl text-white shadow-xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 -mr-10 -mt-10 rounded-full group-hover:scale-110 transition-transform"></div>
                            <h5 className="font-bold mb-1 relative z-10">ระบบบันทึกด่วน</h5>
                            <p className="text-[10px] text-blue-200 relative z-10">การกดปุ่มบันทึกจะล้างข้อมูลแคชและอัปเดตหน้าบ้านทันที โปรดตรวจสอบข้อมูลให้ถูกต้องก่อนบันทึก</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AdminAbout;
