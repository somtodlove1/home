import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/home/Navbar';
import Footer from '../components/home/Footer';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const HouseDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [house, setHouse] = useState(null);
    const [others, setOthers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        window.scrollTo(0, 0);
        setLoading(true);

        // ดึงข้อมูลบ้านตาม ID จาก API จริง
        axios.get(`${API}/houses/${id}`)
            .then(res => setHouse(res.data.data))
            .catch(() => navigate('/'))
            .finally(() => setLoading(false));

        // ดึงบ้านอื่นๆ สำหรับ "ดูแบบบ้านอื่น"
        axios.get(`${API}/houses`)
            .then(res => {
                const all = res.data.data || [];
                setOthers(all.filter(h => String(h.id) !== String(id)).slice(0, 3));
            })
            .catch(() => setOthers([]));
    }, [id]);

    if (loading) {
        return (
            <div className="font-sans bg-white">
                <Navbar />
                <div className="h-[500px] bg-gray-200 animate-pulse" />
                <div className="bg-blue-900 h-32 animate-pulse opacity-60" />
                <div className="container mx-auto px-4 py-16 space-y-4">
                    <div className="h-8 bg-gray-200 rounded w-1/3 animate-pulse" />
                    <div className="h-4 bg-gray-200 rounded animate-pulse" />
                    <div className="h-4 bg-gray-200 rounded w-5/6 animate-pulse" />
                </div>
                <Footer />
            </div>
        );
    }

    if (!house) return null;

    return (
        <div className="font-sans bg-white">
            <Navbar />

            {/* SECTION 1: Hero & Info Bar */}
            <div className="relative">
                <div className="h-[500px] w-full overflow-hidden">
                    {house.image_url ? (
                        <img src={house.image_url} alt={house.name} className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full bg-gradient-to-br from-blue-900 to-blue-700 flex items-center justify-center">
                            <svg className="w-32 h-32 text-white/30" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
                            </svg>
                        </div>
                    )}
                </div>

                {/* แถบข้อมูลสีน้ำเงิน */}
                <div className="bg-blue-900 text-white py-8">
                    <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="text-center md:text-left">
                            <h1 className="text-4xl font-bold uppercase tracking-wide">{house.name}</h1>
                            <p className="text-blue-300 mt-1">รหัสแบบ: H-{String(id).padStart(3, '0')}</p>
                        </div>

                        <div className="flex gap-8 text-center">
                            {house.area > 0 && (
                                <>
                                    <div>
                                        <div className="text-2xl font-bold">{house.area}</div>
                                        <div className="text-xs text-blue-300 uppercase">ตร.ม.</div>
                                    </div>
                                    <div className="w-px bg-blue-700 h-10" />
                                </>
                            )}
                            {house.bedrooms > 0 && (
                                <>
                                    <div>
                                        <div className="text-2xl font-bold">{house.bedrooms}</div>
                                        <div className="text-xs text-blue-300 uppercase">ห้องนอน</div>
                                    </div>
                                    <div className="w-px bg-blue-700 h-10" />
                                </>
                            )}
                            {house.bathrooms > 0 && (
                                <div>
                                    <div className="text-2xl font-bold">{house.bathrooms}</div>
                                    <div className="text-xs text-blue-300 uppercase">ห้องน้ำ</div>
                                </div>
                            )}
                        </div>

                        <div className="text-center md:text-right">
                            <div className="text-sm text-blue-300">ราคาประเมินก่อสร้าง</div>
                            <div className="text-2xl font-bold text-orange-400">
                                {house.price
                                    ? `฿${Number(house.price).toLocaleString()} บาท`
                                    : 'ติดต่อสอบถาม'}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* SECTION 2: รายละเอียด */}
            <div className="container mx-auto px-4 py-16">
                <h2 className="text-3xl font-bold text-blue-900 mb-6 border-b pb-4">รายละเอียด</h2>

                {house.description && (
                    <p className="text-gray-600 text-lg leading-relaxed mb-10 max-w-3xl">
                        {house.description}
                    </p>
                )}

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {house.bedrooms > 0 && (
                        <div className="bg-blue-50 rounded-xl p-6 text-center">
                            <div className="text-3xl mb-2">🛏️</div>
                            <div className="text-2xl font-bold text-blue-900">{house.bedrooms}</div>
                            <div className="text-sm text-gray-500">ห้องนอน</div>
                        </div>
                    )}
                    {house.bathrooms > 0 && (
                        <div className="bg-blue-50 rounded-xl p-6 text-center">
                            <div className="text-3xl mb-2">🚿</div>
                            <div className="text-2xl font-bold text-blue-900">{house.bathrooms}</div>
                            <div className="text-sm text-gray-500">ห้องน้ำ</div>
                        </div>
                    )}
                    {house.floors > 0 && (
                        <div className="bg-blue-50 rounded-xl p-6 text-center">
                            <div className="text-3xl mb-2">🏠</div>
                            <div className="text-2xl font-bold text-blue-900">{house.floors}</div>
                            <div className="text-sm text-gray-500">ชั้น</div>
                        </div>
                    )}
                    {house.area > 0 && (
                        <div className="bg-blue-50 rounded-xl p-6 text-center">
                            <div className="text-3xl mb-2">📐</div>
                            <div className="text-2xl font-bold text-blue-900">{house.area}</div>
                            <div className="text-sm text-gray-500">ตร.ม.</div>
                        </div>
                    )}
                </div>
            </div>

            {/* SECTION 3: CTA */}
            <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-4">สนใจแบบบ้านนี้?</h2>
                    <p className="text-blue-200 mb-8 max-w-lg mx-auto">
                        ติดต่อเราเพื่อขอใบเสนอราคา หรือนัดพูดคุยกับทีมงานของเรา
                    </p>
                    <Link to="/contact">
                        <button className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-full font-bold shadow-lg transform hover:scale-105 transition text-lg">
                            สอบถาม / ประเมินราคาก่อสร้าง
                        </button>
                    </Link>
                </div>
            </div>

            {/* SECTION 4: บ้านอื่นๆ */}
            {others.length > 0 && (
                <div className="container mx-auto px-4 py-16">
                    <div className="text-center mb-10">
                        <h3 className="text-2xl font-bold text-gray-800">ดูแบบบ้านอื่นๆ</h3>
                        <div className="w-16 h-1 bg-orange-500 mx-auto mt-2 rounded-full" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {others.map((item) => (
                            <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition group">
                                <div className="h-48 overflow-hidden bg-gray-100">
                                    {item.image_url ? (
                                        <img
                                            src={item.image_url}
                                            alt={item.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-300">
                                            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
                                            </svg>
                                        </div>
                                    )}
                                </div>
                                <div className="p-4">
                                    <h4 className="font-bold text-lg mb-1">{item.name}</h4>
                                    <p className="text-gray-500 text-sm mb-1">
                                        {item.price ? `฿${Number(item.price).toLocaleString()}` : 'ติดต่อสอบถาม'}
                                    </p>
                                    <p className="text-gray-400 text-xs mb-3">
                                        {item.bedrooms > 0 && `${item.bedrooms} ห้องนอน `}
                                        {item.bathrooms > 0 && `${item.bathrooms} ห้องน้ำ`}
                                        {item.area > 0 && ` • ${item.area} ตร.ม.`}
                                    </p>
                                    <Link
                                        to={`/house-model/${item.id}`}
                                        className="block text-center border border-blue-900 text-blue-900 py-2 rounded hover:bg-blue-900 hover:text-white transition"
                                    >
                                        ดูรายละเอียด
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <Footer />
        </div>
    );
};

export default HouseDetailPage;