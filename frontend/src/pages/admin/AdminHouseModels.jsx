import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Pencil, Trash2, Eye, X, Home, BedDouble, Bath, Layers, Ruler } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const emptyHouse = { name: '', description: '', price: '', bedrooms: 2, bathrooms: 1, area: '', floors: 1, image_url: '' };

const AdminHouseModels = () => {
    const [houses, setHouses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState({ ...emptyHouse });

    useEffect(() => { fetchHouses(); }, []);

    const fetchHouses = async () => {
        try {
            const res = await axios.get(`${API}/houses`);
            setHouses(res.data.data || []);
        } catch {
            setHouses([]);
        } finally {
            setLoading(false);
        }
    };

    const openCreate = () => { setEditing(null); setForm({ ...emptyHouse }); setShowModal(true); };
    const openEdit = (h) => { setEditing(h.id); setForm({ ...h }); setShowModal(true); };

    const handleSave = async () => {
        try {
            if (editing) {
                await axios.put(`${API}/houses/${editing}`, form);
            } else {
                await axios.post(`${API}/houses`, form);
            }
            setShowModal(false);
            fetchHouses();
        } catch (error) {
            alert('เกิดข้อผิดพลาด: ' + (error.response?.data?.message || error.message));
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('ยืนยันการลบแบบบ้านนี้?')) return;
        try {
            await axios.delete(`${API}/houses/${id}`);
            fetchHouses();
        } catch (error) {
            alert('ลบไม่สำเร็จ');
        }
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex justify-between items-center">
                <p className="text-slate-500">เพิ่ม แก้ไข ลบ แบบบ้านที่แสดงบนเว็บไซต์</p>
                <button onClick={openCreate} className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-2xl font-bold text-sm shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95">
                    <Plus size={18} /> เพิ่มแบบบ้านใหม่
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
                <div className="bg-white rounded-2xl p-6 border border-slate-100">
                    <p className="text-3xl font-black text-slate-900">{houses.length}</p>
                    <p className="text-sm text-slate-500 mt-1">แบบบ้านทั้งหมด</p>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-slate-100">
                    <p className="text-3xl font-black text-emerald-600">{houses.filter(h => h.price && h.price > 0).length}</p>
                    <p className="text-sm text-slate-500 mt-1">มีราคาแล้ว</p>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-slate-100">
                    <p className="text-3xl font-black text-blue-600">{houses.filter(h => h.floors >= 2).length}</p>
                    <p className="text-sm text-slate-500 mt-1">บ้าน 2 ชั้นขึ้นไป</p>
                </div>
            </div>

            {/* Grid */}
            {loading ? (
                <div className="text-center py-20 text-slate-400">กำลังโหลด...</div>
            ) : houses.length === 0 ? (
                <div className="bg-white rounded-3xl border-2 border-dashed border-slate-200 p-16 text-center">
                    <Home size={48} className="mx-auto text-slate-300 mb-4" />
                    <p className="text-slate-500 font-bold text-lg">ยังไม่มีแบบบ้าน</p>
                    <p className="text-slate-400 text-sm mt-1">กดปุ่ม "เพิ่มแบบบ้านใหม่" เพื่อเริ่มต้น</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {houses.map(house => (
                        <div key={house.id} className="group bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-lg transition-all">
                            {/* Image */}
                            <div className="h-48 bg-slate-100 relative overflow-hidden">
                                {house.image_url ? (
                                    <img src={house.image_url} alt={house.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center"><Home size={40} className="text-slate-300" /></div>
                                )}
                                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => openEdit(house)} className="w-9 h-9 bg-white rounded-xl flex items-center justify-center shadow-lg hover:bg-blue-50 text-blue-600"><Pencil size={14} /></button>
                                    <button onClick={() => handleDelete(house.id)} className="w-9 h-9 bg-white rounded-xl flex items-center justify-center shadow-lg hover:bg-red-50 text-red-600"><Trash2 size={14} /></button>
                                </div>
                            </div>
                            {/* Info */}
                            <div className="p-6">
                                <h3 className="font-bold text-lg text-slate-900 mb-2">{house.name}</h3>
                                <p className="text-blue-600 font-black text-xl mb-4">
                                    {house.price ? `฿${Number(house.price).toLocaleString()}` : 'ยังไม่ระบุราคา'}
                                </p>
                                <div className="flex items-center gap-4 text-sm text-slate-500">
                                    <span className="flex items-center gap-1"><BedDouble size={14} /> {house.bedrooms}</span>
                                    <span className="flex items-center gap-1"><Bath size={14} /> {house.bathrooms}</span>
                                    <span className="flex items-center gap-1"><Layers size={14} /> {house.floors} ชั้น</span>
                                    {house.area && <span className="flex items-center gap-1"><Ruler size={14} /> {house.area} ตร.ม.</span>}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* ==================== Modal ==================== */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
                    <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-8" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-xl font-black text-slate-900">{editing ? 'แก้ไขแบบบ้าน' : 'เพิ่มแบบบ้านใหม่'}</h2>
                            <button onClick={() => setShowModal(false)} className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center hover:bg-slate-200"><X size={18} /></button>
                        </div>

                        <div className="space-y-5">
                            <div>
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest block mb-2">ชื่อแบบบ้าน</label>
                                <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full bg-slate-50 border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-blue-500" placeholder="เช่น Modern House A1" />
                            </div>
                            <div>
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest block mb-2">รายละเอียด</label>
                                <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} className="w-full bg-slate-50 border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-blue-500 resize-none" placeholder="ข้อมูลเพิ่มเติมของแบบบ้าน" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest block mb-2">ราคา (บาท)</label>
                                    <input type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} className="w-full bg-slate-50 border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-blue-500" placeholder="1500000" />
                                </div>
                                <div>
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest block mb-2">พื้นที่ (ตร.ม.)</label>
                                    <input type="number" value={form.area} onChange={e => setForm({ ...form, area: e.target.value })} className="w-full bg-slate-50 border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-blue-500" placeholder="120" />
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest block mb-2">ห้องนอน</label>
                                    <input type="number" value={form.bedrooms} onChange={e => setForm({ ...form, bedrooms: e.target.value })} className="w-full bg-slate-50 border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-blue-500" />
                                </div>
                                <div>
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest block mb-2">ห้องน้ำ</label>
                                    <input type="number" value={form.bathrooms} onChange={e => setForm({ ...form, bathrooms: e.target.value })} className="w-full bg-slate-50 border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-blue-500" />
                                </div>
                                <div>
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest block mb-2">จำนวนชั้น</label>
                                    <input type="number" value={form.floors} onChange={e => setForm({ ...form, floors: e.target.value })} className="w-full bg-slate-50 border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-blue-500" />
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-black text-slate-400 uppercase tracking-widest block mb-2">URL รูปภาพ</label>
                                <input value={form.image_url} onChange={e => setForm({ ...form, image_url: e.target.value })} className="w-full bg-slate-50 border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-blue-500" placeholder="https://..." />
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 mt-8">
                            <button onClick={() => setShowModal(false)} className="px-8 py-3 rounded-2xl border border-slate-200 text-slate-600 font-bold text-sm hover:bg-slate-50">ยกเลิก</button>
                            <button onClick={handleSave} className="px-8 py-3 rounded-2xl bg-blue-600 text-white font-bold text-sm shadow-lg shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all">
                                {editing ? 'บันทึกการแก้ไข' : 'เพิ่มแบบบ้าน'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminHouseModels;
