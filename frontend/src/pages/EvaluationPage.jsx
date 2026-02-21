import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/home/Navbar';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const EvaluationPage = () => {
    // Scroll to top on load
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // State เก็บข้อมูลทั้งหมดใน object เดียว
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        lineId: '',
        address: '',
        project: '', // ชื่อหมู่บ้าน/โครงการ
        zone: '', // โซน/เขต
        serviceType: 'price_estimate', // ประเภทบริการ (default)
        description: '',
        images: null
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (e) => {
        // ในที่นี้เก็บแค่ชื่อไฟล์โชว์เล่นๆ (ของจริงต้องใช้ FormData API ส่งไป Backend)
        setFormData({ ...formData, images: e.target.files[0] });
    };

    const [submitLoading, setSubmitLoading] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [submitError, setSubmitError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitError('');
        setSubmitLoading(true);
        try {
            await axios.post(`${API}/requests`, {
                name: formData.name,
                phone: formData.phone,
                line_id: formData.lineId,
                address: formData.address,
                project: formData.project,
                zone: formData.zone,
                service_type: formData.serviceType,
                request_type: 'evaluation',
                description: formData.description,
            });
            setSubmitSuccess(true);
            setFormData({ name: '', phone: '', lineId: '', address: '', project: '', zone: '', serviceType: 'price_estimate', description: '', images: null });
        } catch (err) {
            setSubmitError(err.response?.data?.message || 'เกิดข้อผิดพลาด กรุณาลองใหม่');
        } finally {
            setSubmitLoading(false);
        }
    };

    return (
        <div className="font-sans text-gray-800 bg-gray-50 min-h-screen">
            <Navbar />

            {/* --- 1. HERO HEADER --- */}
            <div className="relative w-full h-[350px] md:h-[450px] mt-16 md:mt-20">
                <img
                    src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=2070&auto=format&fit=crop"
                    alt="Home Inspection"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 via-blue-800/70 to-blue-900/20 flex items-center">
                    <div className="container mx-auto px-6 md:px-12 text-white">
                        <span className="bg-orange-500 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3 inline-block">
                            Service Request
                        </span>
                        <h1 className="text-3xl md:text-5xl font-bold mb-3 leading-tight">
                            ประเมินราคา & ตรวจสอบบ้าน
                        </h1>
                        <p className="text-gray-200 text-lg max-w-xl font-light">
                            ส่งข้อมูลบ้านของคุณเพื่อให้ผู้เชี่ยวชาญประเมินราคาเบื้องต้น <br className="hidden md:block" />
                            หรือนัดหมายเข้าตรวจสอบ Defect ก่อนโอนกรรมสิทธิ์
                        </p>
                    </div>
                </div>
            </div>

            {/* --- 2. MAIN FORM SECTION --- */}
            <div className="container mx-auto px-4 md:px-12 -mt-16 relative z-10 pb-20">
                <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">

                    <div className="grid grid-cols-1 lg:grid-cols-3">

                        {/* LEFT COLUMN: Contact & Address */}
                        <div className="p-8 lg:p-10 lg:col-span-2 space-y-8">

                            {/* Header ในฟอร์ม */}
                            <div className="border-b border-gray-100 pb-4">
                                <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                                    <span className="bg-blue-100 text-blue-800 p-2 rounded-lg">📝</span>
                                    กรอกรายละเอียดงาน
                                </h2>
                                <p className="text-gray-500 text-sm mt-1 ml-11">กรุณากรอกข้อมูลให้ครบถ้วนเพื่อให้เจ้าหน้าที่ติดต่อกลับได้รวดเร็ว</p>
                            </div>

                            {/* Section 1: ข้อมูลผู้ติดต่อ */}
                            <div>
                                <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
                                    <span className="w-6 h-6 rounded-full bg-blue-900 text-white flex items-center justify-center text-xs">1</span>
                                    ข้อมูลผู้ติดต่อ
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="relative">
                                        <label className="text-sm font-semibold text-gray-600 mb-1 block">ชื่อ - นามสกุล</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>
                                            </div>
                                            <input
                                                type="text"
                                                name="name"
                                                required
                                                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 transition"
                                                placeholder="ระบุชื่อของคุณ"
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                    <div className="relative">
                                        <label className="text-sm font-semibold text-gray-600 mb-1 block">เบอร์โทรศัพท์</label>
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
                                            </div>
                                            <input
                                                type="tel"
                                                name="phone"
                                                required
                                                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 transition"
                                                placeholder="08x-xxx-xxxx"
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Section 2: ข้อมูลสถานที่ */}
                            <div>
                                <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
                                    <span className="w-6 h-6 rounded-full bg-blue-900 text-white flex items-center justify-center text-xs">2</span>
                                    สถานที่หน้างาน
                                </h3>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="text-sm font-semibold text-gray-600 mb-1 block">ชื่อโครงการ / หมู่บ้าน</label>
                                            <input
                                                type="text"
                                                name="project"
                                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 transition"
                                                placeholder="เช่น หมู่บ้านแสนสิริ, คอนโดลุมพินี"
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-semibold text-gray-600 mb-1 block">โซน / เขต</label>
                                            <input
                                                type="text"
                                                name="zone" // ใช้ field zone ตาม state
                                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 transition"
                                                placeholder="เช่น บางนา, ลาดพร้าว"
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="text-sm font-semibold text-gray-600 mb-1 block">ที่อยู่โดยละเอียด</label>
                                        <textarea
                                            name="address"
                                            rows="2"
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 transition resize-none"
                                            placeholder="บ้านเลขที่, ซอย, ถนน..."
                                            onChange={handleChange}
                                        ></textarea>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT COLUMN: Service Type & Upload */}
                        <div className="bg-gray-50/50 p-8 lg:p-10 border-l border-gray-100 flex flex-col justify-between">
                            <div className="space-y-8">
                                {/* Section 3: ประเภทบริการ */}
                                <div>
                                    <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
                                        <span className="w-6 h-6 rounded-full bg-blue-900 text-white flex items-center justify-center text-xs">3</span>
                                        เลือกประเภทบริการ
                                    </h3>
                                    <div className="space-y-3">
                                        <label className="flex items-center p-3 border border-gray-200 rounded-lg bg-white cursor-pointer hover:border-blue-500 hover:shadow-sm transition">
                                            <input type="radio" name="serviceType" value="price_estimate" defaultChecked className="text-blue-900 focus:ring-blue-900" onChange={handleChange} />
                                            <div className="ml-3">
                                                <span className="block text-sm font-bold text-gray-800">ประเมินราคาซ่อม/สร้าง</span>
                                                <span className="block text-xs text-gray-500">สำหรับผู้ที่ต้องการทราบงบประมาณ</span>
                                            </div>
                                        </label>
                                        <label className="flex items-center p-3 border border-gray-200 rounded-lg bg-white cursor-pointer hover:border-blue-500 hover:shadow-sm transition">
                                            <input type="radio" name="serviceType" value="inspection" className="text-blue-900 focus:ring-blue-900" onChange={handleChange} />
                                            <div className="ml-3">
                                                <span className="block text-sm font-bold text-gray-800">ตรวจสอบบ้าน (Defect)</span>
                                                <span className="block text-xs text-gray-500">ตรวจก่อนโอน หรือตรวจประจำปี</span>
                                            </div>
                                        </label>
                                    </div>
                                </div>

                                {/* Section 4: รายละเอียด & รูปภาพ */}
                                <div>
                                    <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
                                        <span className="w-6 h-6 rounded-full bg-blue-900 text-white flex items-center justify-center text-xs">4</span>
                                        รายละเอียด & รูปภาพ
                                    </h3>

                                    <textarea
                                        name="description"
                                        className="w-full h-24 p-4 mb-4 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-blue-900 text-sm resize-none"
                                        placeholder="อธิบายเพิ่มเติมเกี่ยวกับงานที่ต้องการ..."
                                        onChange={handleChange}
                                    ></textarea>

                                    <div className="border-2 border-dashed border-gray-300 rounded-xl bg-white hover:bg-blue-50 hover:border-blue-400 transition-colors cursor-pointer relative py-8 text-center group">
                                        <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={handleImageChange} accept="image/*" />
                                        <div className="flex flex-col items-center justify-center">
                                            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                </svg>
                                            </div>
                                            <span className="text-sm font-medium text-gray-600 group-hover:text-blue-800">คลิกเพื่ออัพโหลดรูปภาพ</span>
                                            <span className="text-xs text-gray-400 mt-1">หรือลากไฟล์มาวางที่นี่</span>
                                            {formData.images && <span className="text-xs text-green-600 mt-2 font-bold">เลือกไฟล์แล้ว: {formData.images.name}</span>}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="mt-8">
                                {submitSuccess && (
                                    <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm text-center font-semibold">
                                        ✅ ส่งข้อมูลสำเร็จ! ทีมงานจะติดต่อกลับภายใน 24 ชั่วโมง
                                    </div>
                                )}
                                {submitError && (
                                    <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm text-center">
                                        ⚠️ {submitError}
                                    </div>
                                )}
                                <button type="submit" disabled={submitLoading} className="w-full bg-blue-900 hover:bg-blue-800 disabled:opacity-60 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition duration-300 flex items-center justify-center gap-2">
                                    <span>{submitLoading ? 'กำลังส่ง...' : 'ส่งข้อมูลประเมินราคา'}</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </button>
                                <p className="text-center text-xs text-gray-400 mt-3">
                                    เจ้าหน้าที่จะติดต่อกลับภายใน 24 ชั่วโมง
                                </p>
                            </div>
                        </div>

                    </div>
                </form>
            </div>

            {/* --- 3. FOOTER (คงเดิม) --- */}
            <footer className="bg-blue-900 text-white py-10 border-t-4 border-white/10">
                <div className="container mx-auto px-4 md:px-12 flex flex-col md:flex-row justify-between items-start gap-8">
                    <div className="bg-white p-4 rounded shadow-lg">
                        <div className="flex items-center gap-2">
                            <span className="text-orange-500 text-4xl font-bold">S</span>
                            <div className="flex flex-col">
                                <span className="text-gray-900 font-bold text-sm">SITTITHONGKAMDE</span>
                                <span className="text-gray-400 text-[8px] tracking-widest uppercase">Building Contractor</span>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2 text-sm text-blue-100">
                        <h3 className="font-bold text-white text-lg mb-2">เมนูหลัก</h3>
                        <ul className="space-y-1">
                            <li><a href="#" className="hover:text-white transition">หน้าแรก</a></li>
                            <li><a href="#" className="hover:text-white transition">แบบบ้าน / ซ่อมบ้าน / ประเมินบ้าน</a></li>
                            <li><a href="#" className="hover:text-white transition">เกี่ยวกับเรา</a></li>
                            <li><a href="#" className="hover:text-white transition">ติดต่อเรา</a></li>
                        </ul>
                    </div>

                    <div className="text-right w-full md:w-auto">
                        <h3 className="font-bold text-lg mb-2">ระยะเวลาทำการ</h3>
                        <p className="text-sm text-blue-100">จันทร์ - เสาร์ : 7.00 น. - 19.00 น.</p>
                        <p className="text-sm text-blue-100">อาทิตย์ : 9.00 น. - 19.00 น.</p>
                        <h3 className="font-bold text-lg mt-4 mb-1">เบอร์ติดต่อ</h3>
                        <p className="text-sm text-blue-100 font-mono tracking-wide">094-507-6062, 098-503-7102</p>
                    </div>
                </div>
            </footer>

        </div>
    );
};

export default EvaluationPage;