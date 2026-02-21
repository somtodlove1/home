import React, { useState, useEffect } from 'react';
import { Star } from 'lucide-react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const StarRating = ({ rating }) => (
    <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map(s => (
            <Star key={s} size={14} className={s <= rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'} />
        ))}
    </div>
);

const TestimonialsSection = () => {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(`${API}/testimonials?active=1`)
            .then(res => {
                setReviews(res.data.data || []);
            })
            .catch(() => setReviews([]))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return (
        <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[1, 2, 3].map(i => <div key={i} className="bg-gray-100 rounded-2xl h-48 animate-pulse" />)}
                </div>
            </div>
        </section>
    );

    // ไม่มีรีวิว → ไม่แสดง section นี้เลย
    if (reviews.length === 0) return null;

    // คำนวณคะแนนเฉลี่ยจากรีวิวจริง
    const avgRating = (reviews.reduce((sum, r) => sum + (r.rating || 5), 0) / reviews.length).toFixed(1);

    return (
        <section className="py-20 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="text-center mb-14">
                    <span className="text-orange-500 font-semibold text-sm uppercase tracking-wider">รีวิวจากลูกค้า</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">ลูกค้าพูดถึงเราอย่างไร</h2>
                    <div className="w-20 h-1.5 bg-orange-500 mx-auto mt-4 rounded-full"></div>
                    <div className="flex items-center justify-center gap-2 mt-5">
                        <div className="flex">{[1, 2, 3, 4, 5].map(s => <Star key={s} size={20} className="text-amber-400 fill-amber-400" />)}</div>
                        <span className="font-bold text-slate-800">{avgRating}/5</span>
                        <span className="text-slate-400 text-sm">จาก {reviews.length} รีวิว</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reviews.map((r, i) => (
                        <div key={r.id || i} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col gap-4">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                                        {r.avatar_letter || r.customer_name?.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-bold text-slate-800 text-sm">{r.customer_name}</p>
                                        <p className="text-xs text-slate-400">{r.location}</p>
                                    </div>
                                </div>
                                <StarRating rating={r.rating} />
                            </div>
                            <p className="text-slate-600 text-sm leading-relaxed flex-1">"{r.review_text}"</p>
                            {r.project_type && (
                                <div className="pt-3 border-t border-slate-100">
                                    <span className="text-xs bg-blue-50 text-blue-700 font-medium px-3 py-1 rounded-full">🏠 {r.project_type}</span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
