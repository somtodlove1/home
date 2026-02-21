import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/home/Navbar';
import Footer from '../components/home/Footer';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const ContactPage = () => {
    const [form, setForm] = useState({
        name: '',
        phone: '',
        line_id: '',
        email: '',
        address: '',
        project: '',
        zone: '',
        service_type: 'price_estimate',
        request_type: 'renovation',
        description: '',
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');

    // Dynamic contact info from admin
    const [contactInfo, setContactInfo] = useState({
        phone: '094-507-6062', line: '@PG888', email: 'toflo@gmail.com',
        address: 'ถนน มิตรไมตรี ตำบล บางเมืองใหม่ อำเภอเมืองสมุทรปราการ สมุทรปราการ 10270',
        facebook: 'ก่อสร้าง สิทธิทองคำดี-โอสือทีม',
        company_name: 'ก่อสร้าง สิทธิทองคำดี',
        company_slogan: 'สร้างบ้าน ซ่อมบ้าน ต่อเติม ครบจบในที่เดียว',
    });

    useEffect(() => {
        axios.get(`${API}/configs`).then(res => {
            const c = res.data.data || {};
            if (c.contact_info) setContactInfo(prev => ({ ...prev, ...c.contact_info }));
        }).catch(() => { });
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await axios.post(`${API}/requests`, form);
            setSuccess(true);
            setForm({
                name: '', phone: '', line_id: '', email: '',
                address: '', project: '', zone: '',
                service_type: 'price_estimate', request_type: 'renovation', description: '',
            });
        } catch (err) {
            setError(err.response?.data?.message || 'เกิดข้อผิดพลาด กรุณาลองใหม่');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="font-sans bg-gray-50 min-h-screen flex flex-col justify-between">
            <Navbar />

            {/* Hero Image */}
            <div className="w-full h-[320px] md:h-[420px] mt-16">
                <img
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80"
                    alt="Hero Contact"
                    className="w-full h-full object-cover"
                />
            </div>

            {/* Contact Info + Map */}
            <div className="container mx-auto px-4 -mt-16 md:-mt-24 relative z-10 mb-16">
                <div className="bg-gray-900 text-white rounded-xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
                    {/* ฝั่งซ้าย: ข้อมูลติดต่อ */}
                    <div className="w-full md:w-1/2 p-8 md:p-12 relative overflow-hidden">
                        <div className="absolute inset-0 opacity-10 pointer-events-none">
                            <img src="https://images.unsplash.com/photo-1613545325278-f24b0cae1224?w=800&q=80" className="w-full h-full object-cover" alt="bg" />
                        </div>

                        <div className="relative z-10">
                            <h1 className="text-3xl md:text-4xl font-bold mb-2">{contactInfo.company_name}</h1>
                            <p className="text-gray-400 mb-8 text-sm md:text-base">
                                {contactInfo.company_slogan}<br />
                                เราคือผู้เชี่ยวชาญด้านงานก่อสร้างและซ่อมแซมทุกรูปแบบ
                            </p>

                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center flex-shrink-0">📞</div>
                                    <span className="text-xl font-medium">{contactInfo.phone}</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">💬</div>
                                    <span className="text-xl font-medium">{contactInfo.line}</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center flex-shrink-0">✉️</div>
                                    <span className="text-lg">{contactInfo.email}</span>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center flex-shrink-0 mt-1">📍</div>
                                    <span className="text-gray-300 leading-relaxed">
                                        {contactInfo.address}
                                    </span>
                                </div>
                                <div className="flex items-center gap-4 pt-4 border-t border-gray-700">
                                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold">f</div>
                                    <span className="text-lg font-medium">{contactInfo.facebook}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ฝั่งขวา: แผนที่ */}
                    <div className="w-full md:w-1/2 min-h-[400px] bg-gray-200">
                        <iframe
                            title="map"
                            className="w-full h-full min-h-[400px]"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3877.075486872583!2d100.5955683!3d13.6282367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e2a6d716260e0d%3A0x600f64c6c2132e0!2z4LiW4LiZ4LiZ4Lih4Li04LiV4Lij4LmE4Lih4LiV4Lij4Li1IOC4leC4s-C4aOC4peC4muC4suC4h-C5gOC4oeC4tOC4reC4h-C5g-C4q-C4oeC5iA!5e0!3m2!1sth!2sth!4v1650000000000!5m2!1sth!2sth"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                        />
                    </div>
                </div>
            </div>

            {/* ==================== REQUEST FORM ==================== */}
            <div className="container mx-auto px-4 mb-20">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold text-blue-900">ส่งคำขอบริการ</h2>
                        <p className="text-gray-500 mt-2">กรอกข้อมูลด้านล่างเพื่อให้ทีมงานติดต่อกลับโดยเร็วที่สุด</p>
                    </div>

                    {success ? (
                        <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center">
                            <div className="text-5xl mb-4">✅</div>
                            <h3 className="text-2xl font-bold text-green-700 mb-2">ส่งคำขอสำเร็จแล้ว!</h3>
                            <p className="text-green-600">ทีมงานจะติดต่อกลับหาคุณโดยเร็วที่สุด</p>
                            <button
                                onClick={() => setSuccess(false)}
                                className="mt-6 px-8 py-3 bg-blue-900 text-white rounded-full font-bold hover:bg-blue-800 transition"
                            >
                                ส่งคำขออีกรายการ
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-md border border-gray-100 p-8 space-y-5">

                            {/* ชื่อ + โทร */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">ชื่อ-นามสกุล <span className="text-red-500">*</span></label>
                                    <input
                                        name="name" value={form.name} onChange={handleChange} required
                                        placeholder="กรอกชื่อ-นามสกุล"
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 text-sm transition"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">เบอร์โทรศัพท์ <span className="text-red-500">*</span></label>
                                    <input
                                        name="phone" value={form.phone} onChange={handleChange} required
                                        placeholder="0XX-XXX-XXXX"
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 text-sm transition"
                                    />
                                </div>
                            </div>

                            {/* LINE + Email */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">LINE ID</label>
                                    <input
                                        name="line_id" value={form.line_id} onChange={handleChange}
                                        placeholder="@ชื่อ LINE ของคุณ"
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 text-sm transition"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">อีเมล</label>
                                    <input
                                        name="email" value={form.email} onChange={handleChange} type="email"
                                        placeholder="example@email.com"
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 text-sm transition"
                                    />
                                </div>
                            </div>

                            {/* ที่อยู่ */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">ที่อยู่โครงการ / สถานที่</label>
                                <input
                                    name="address" value={form.address} onChange={handleChange}
                                    placeholder="บ้านเลขที่ ถนน ตำบล อำเภอ จังหวัด"
                                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 text-sm transition"
                                />
                            </div>

                            {/* ประเภทบริการ */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">ประเภทบริการ <span className="text-red-500">*</span></label>
                                    <select
                                        name="request_type" value={form.request_type} onChange={handleChange} required
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 text-sm transition"
                                    >
                                        <option value="renovation">รีโนเวท / ต่อเติม</option>
                                        <option value="construction">รับสร้างบ้านใหม่</option>
                                        <option value="evaluation">ประเมินราคา</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">รูปแบบการบริการ</label>
                                    <select
                                        name="service_type" value={form.service_type} onChange={handleChange}
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 text-sm transition"
                                    >
                                        <option value="price_estimate">ขอใบเสนอราคา</option>
                                        <option value="inspection">ขอตรวจสอบหน้างาน</option>
                                    </select>
                                </div>
                            </div>

                            {/* รายละเอียด */}
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1.5">รายละเอียดงาน</label>
                                <textarea
                                    name="description" value={form.description} onChange={handleChange}
                                    rows={4}
                                    placeholder="อธิบายงานที่ต้องการ เช่น ต่อเติมครัว ขนาดพื้นที่ งบประมาณโดยประมาณ ฯลฯ"
                                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-900/20 focus:border-blue-900 text-sm transition resize-none"
                                />
                            </div>

                            {error && (
                                <div className="flex items-center gap-2 text-red-600 bg-red-50 border border-red-100 rounded-lg px-4 py-3 text-sm">
                                    <span>⚠️</span><span>{error}</span>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-3.5 rounded-xl transition disabled:opacity-60 disabled:cursor-not-allowed text-base"
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                        </svg>
                                        กำลังส่ง...
                                    </span>
                                ) : '📨 ส่งคำขอบริการ'}
                            </button>
                        </form>
                    )}
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default ContactPage;