import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Star, Plus, Pencil, Trash2, X, Save, Eye, EyeOff } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const EMPTY = { customer_name: '', location: '', project_type: '', rating: 5, review_text: '', avatar_letter: '', is_active: 1, sort_order: 0 };

const StarSelect = ({ value, onChange }) => (
    <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map(s => (
            <button type="button" key={s} onClick={() => onChange(s)}>
                <Star size={22} className={s <= value ? 'text-amber-400 fill-amber-400' : 'text-gray-300'} />
            </button>
        ))}
    </div>
);

export default function AdminTestimonials() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState(null); // null | 'add' | item object
    const [form, setForm] = useState(EMPTY);
    const [saving, setSaving] = useState(false);
    const [msg, setMsg] = useState('');

    const load = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${API}/testimonials`);
            setItems(res.data.data || []);
        } catch { setItems([]); } finally { setLoading(false); }
    };

    useEffect(() => { load(); }, []);

    const openAdd = () => { setForm(EMPTY); setModal('add'); setMsg(''); };
    const openEdit = (item) => { setForm({ ...item }); setModal(item); setMsg(''); };
    const closeModal = () => { setModal(null); setMsg(''); };

    const save = async () => {
        if (!form.customer_name || !form.review_text) return setMsg('กรุณากรอกชื่อและรีวิว');
        setSaving(true);
        try {
            const isEdit = modal !== 'add';
            if (isEdit) {
                await axios.put(`${API}/testimonials/${form.id}`, form);
            } else {
                await axios.post(`${API}/testimonials`, form);
            }
            await load();
            closeModal();
        } catch (e) {
            setMsg('บันทึกไม่สำเร็จ: ' + (e.response?.data?.message || e.message));
        } finally { setSaving(false); }
    };

    const remove = async (id) => {
        if (!confirm('ลบรีวิวนี้?')) return;
        await axios.delete(`${API}/testimonials/${id}`);
        load();
    };

    const toggleActive = async (item) => {
        await axios.put(`${API}/testimonials/${item.id}`, { ...item, is_active: item.is_active ? 0 : 1 });
        load();
    };

    const Input = ({ label, name, type = 'text', textarea }) => (
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            {textarea ? (
                <textarea rows={3} value={form[name] || ''} onChange={e => setForm(p => ({ ...p, [name]: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            ) : (
                <input type={type} value={form[name] || ''} onChange={e => setForm(p => ({ ...p, [name]: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            )}
        </div>
    );

    return (
        <div className="p-6">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">⭐ รีวิวลูกค้า</h1>
                    <p className="text-gray-500 text-sm mt-1">จัดการรีวิวที่แสดงบนหน้าเว็บ</p>
                </div>
                <button onClick={openAdd} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition">
                    <Plus size={16} /> เพิ่มรีวิว
                </button>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[1, 2, 3, 4].map(i => <div key={i} className="bg-gray-100 rounded-2xl h-40 animate-pulse" />)}
                </div>
            ) : items.length === 0 ? (
                <div className="text-center py-20 text-gray-400">
                    <Star size={48} className="mx-auto mb-3 opacity-20" />
                    <p>ยังไม่มีรีวิว กด "เพิ่มรีวิว" เพื่อเริ่มต้น</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {items.map(item => (
                        <div key={item.id} className={`bg-white rounded-2xl p-5 border ${item.is_active ? 'border-gray-100' : 'border-red-100 opacity-60'} shadow-sm`}>
                            <div className="flex items-start justify-between mb-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                                        {item.avatar_letter || item.customer_name?.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-800">{item.customer_name}</p>
                                        <p className="text-xs text-gray-400">{item.location} • {item.project_type}</p>
                                    </div>
                                </div>
                                <div className="flex gap-1">
                                    <button onClick={() => toggleActive(item)} title={item.is_active ? 'ซ่อน' : 'แสดง'}
                                        className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400">
                                        {item.is_active ? <Eye size={15} /> : <EyeOff size={15} />}
                                    </button>
                                    <button onClick={() => openEdit(item)} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500"><Pencil size={15} /></button>
                                    <button onClick={() => remove(item.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"><Trash2 size={15} /></button>
                                </div>
                            </div>
                            <div className="flex mb-2">{[1, 2, 3, 4, 5].map(s => <Star key={s} size={13} className={s <= item.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'} />)}</div>
                            <p className="text-gray-600 text-sm line-clamp-3">"{item.review_text}"</p>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal */}
            {modal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl">
                        <div className="flex items-center justify-between p-5 border-b">
                            <h2 className="font-bold text-lg">{modal === 'add' ? 'เพิ่มรีวิว' : 'แก้ไขรีวิว'}</h2>
                            <button onClick={closeModal}><X size={20} /></button>
                        </div>
                        <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
                            <Input label="ชื่อลูกค้า *" name="customer_name" />
                            <div className="grid grid-cols-2 gap-3">
                                <Input label="จังหวัด" name="location" />
                                <Input label="ตัวย่อชื่อ (A)" name="avatar_letter" />
                            </div>
                            <Input label="ประเภทโปรเจกต์ เช่น สร้างบ้านใหม่" name="project_type" />
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">คะแนน</label>
                                <StarSelect value={form.rating} onChange={v => setForm(p => ({ ...p, rating: v }))} />
                            </div>
                            <Input label="ข้อความรีวิว *" name="review_text" textarea />
                            <div className="flex items-center gap-3">
                                <input type="checkbox" id="active" checked={!!form.is_active} onChange={e => setForm(p => ({ ...p, is_active: e.target.checked ? 1 : 0 }))} className="w-4 h-4" />
                                <label htmlFor="active" className="text-sm text-gray-700">แสดงบนเว็บ</label>
                            </div>
                            {msg && <p className="text-red-600 text-sm">{msg}</p>}
                        </div>
                        <div className="p-5 border-t flex gap-3 justify-end">
                            <button onClick={closeModal} className="px-5 py-2 rounded-xl border text-gray-600 hover:bg-gray-50">ยกเลิก</button>
                            <button onClick={save} disabled={saving} className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50">
                                <Save size={15} />{saving ? 'กำลังบันทึก...' : 'บันทึก'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
