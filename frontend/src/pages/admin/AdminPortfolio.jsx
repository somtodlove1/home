import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Pencil, Trash2, X, Save, Eye, EyeOff, Images } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const CATS = ['สร้างบ้านใหม่', 'รีโนเวท', 'ต่อเติม', 'ซ่อมแซม'];
const EMPTY = { title: '', category: 'สร้างบ้านใหม่', location: '', year: new Date().getFullYear().toString(), image_url: '', description: '', is_active: 1, sort_order: 0 };

export default function AdminPortfolio() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState(null);
    const [form, setForm] = useState(EMPTY);
    const [saving, setSaving] = useState(false);
    const [msg, setMsg] = useState('');

    const load = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${API}/portfolio`);
            setItems(res.data.data || []);
        } catch { setItems([]); } finally { setLoading(false); }
    };

    useEffect(() => { load(); }, []);

    const openAdd = () => { setForm(EMPTY); setModal('add'); setMsg(''); };
    const openEdit = (item) => { setForm({ ...item }); setModal(item); setMsg(''); };
    const closeModal = () => { setModal(null); setMsg(''); };

    const save = async () => {
        if (!form.title) return setMsg('กรุณากรอกชื่อผลงาน');
        setSaving(true);
        try {
            const isEdit = modal !== 'add';
            if (isEdit) {
                await axios.put(`${API}/portfolio/${form.id}`, form);
            } else {
                await axios.post(`${API}/portfolio`, form);
            }
            await load(); closeModal();
        } catch (e) {
            setMsg('บันทึกไม่สำเร็จ: ' + (e.response?.data?.message || e.message));
        } finally { setSaving(false); }
    };

    const remove = async (id) => {
        if (!confirm('ลบผลงานนี้?')) return;
        await axios.delete(`${API}/portfolio/${id}`);
        load();
    };

    const toggleActive = async (item) => {
        await axios.put(`${API}/portfolio/${item.id}`, { ...item, is_active: item.is_active ? 0 : 1 });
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
                    <h1 className="text-2xl font-bold text-gray-900">📸 ผลงาน</h1>
                    <p className="text-gray-500 text-sm mt-1">จัดการแกลเลอรี่ผลงาน</p>
                </div>
                <button onClick={openAdd} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition">
                    <Plus size={16} /> เพิ่มผลงาน
                </button>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="bg-gray-100 rounded-2xl h-48 animate-pulse" />)}
                </div>
            ) : items.length === 0 ? (
                <div className="text-center py-20 text-gray-400">
                    <Images size={48} className="mx-auto mb-3 opacity-20" />
                    <p>ยังไม่มีผลงาน กด "เพิ่มผลงาน" เพื่อเริ่มต้น</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {items.map(item => (
                        <div key={item.id} className={`bg-white rounded-2xl overflow-hidden border shadow-sm ${!item.is_active ? 'opacity-50 border-red-100' : 'border-gray-100'}`}>
                            <div className="relative h-40 bg-gray-100">
                                {item.image_url ? (
                                    <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-300"><Images size={40} /></div>
                                )}
                                <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full font-medium">{item.category}</span>
                            </div>
                            <div className="p-4">
                                <p className="font-bold text-gray-800">{item.title}</p>
                                <p className="text-xs text-gray-400 mb-3">📍 {item.location} • {item.year}</p>
                                <div className="flex gap-1 justify-end">
                                    <button onClick={() => toggleActive(item)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400" title={item.is_active ? 'ซ่อน' : 'แสดง'}>
                                        {item.is_active ? <Eye size={15} /> : <EyeOff size={15} />}
                                    </button>
                                    <button onClick={() => openEdit(item)} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500"><Pencil size={15} /></button>
                                    <button onClick={() => remove(item.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"><Trash2 size={15} /></button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal */}
            {modal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl">
                        <div className="flex items-center justify-between p-5 border-b">
                            <h2 className="font-bold text-lg">{modal === 'add' ? 'เพิ่มผลงาน' : 'แก้ไขผลงาน'}</h2>
                            <button onClick={closeModal}><X size={20} /></button>
                        </div>
                        <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
                            <Input label="ชื่อผลงาน *" name="title" />
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">หมวดหมู่</label>
                                <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
                                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                                    {CATS.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <Input label="จังหวัด/พื้นที่" name="location" />
                                <Input label="ปีที่ทำ (เช่น 2567)" name="year" />
                            </div>
                            <Input label="URL รูปภาพ" name="image_url" />
                            {form.image_url && (
                                <img src={form.image_url} alt="preview" className="w-full h-32 object-cover rounded-xl border border-gray-100" />
                            )}
                            <Input label="คำอธิบาย (ไม่บังคับ)" name="description" textarea />
                            <div className="flex items-center gap-3">
                                <input type="checkbox" id="active_p" checked={!!form.is_active} onChange={e => setForm(p => ({ ...p, is_active: e.target.checked ? 1 : 0 }))} className="w-4 h-4" />
                                <label htmlFor="active_p" className="text-sm text-gray-700">แสดงบนเว็บ</label>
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
