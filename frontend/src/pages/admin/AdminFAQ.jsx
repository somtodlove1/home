import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Pencil, Trash2, X, Save, Eye, EyeOff, HelpCircle, ChevronDown } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const CATS = ['การก่อสร้างบ้าน', 'การรีโนเวท', 'ราคา & การชำระเงิน', 'การรับประกัน', 'ทั่วไป'];
const EMPTY = { category: 'ทั่วไป', question: '', answer: '', is_active: 1, sort_order: 0 };

export default function AdminFAQ() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modal, setModal] = useState(null);
    const [form, setForm] = useState(EMPTY);
    const [saving, setSaving] = useState(false);
    const [msg, setMsg] = useState('');
    const [expandedCat, setExpandedCat] = useState(null);

    const load = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${API}/faqs`);
            setItems(res.data.data || []);
        } catch { setItems([]); } finally { setLoading(false); }
    };

    useEffect(() => { load(); }, []);

    // Group by category
    const grouped = items.reduce((acc, item) => {
        const cat = item.category || 'ทั่วไป';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(item);
        return acc;
    }, {});

    const openAdd = () => { setForm(EMPTY); setModal('add'); setMsg(''); };
    const openEdit = (item) => { setForm({ ...item }); setModal(item); setMsg(''); };
    const closeModal = () => { setModal(null); setMsg(''); };

    const save = async () => {
        if (!form.question || !form.answer) return setMsg('กรุณากรอกคำถามและคำตอบ');
        setSaving(true);
        try {
            const isEdit = modal !== 'add';
            if (isEdit) {
                await axios.put(`${API}/faqs/${form.id}`, form);
            } else {
                await axios.post(`${API}/faqs`, form);
            }
            await load(); closeModal();
        } catch (e) {
            setMsg('บันทึกไม่สำเร็จ: ' + (e.response?.data?.message || e.message));
        } finally { setSaving(false); }
    };

    const remove = async (id) => {
        if (!confirm('ลบคำถามนี้?')) return;
        await axios.delete(`${API}/faqs/${id}`);
        load();
    };

    const toggleActive = async (item) => {
        await axios.put(`${API}/faqs/${item.id}`, { ...item, is_active: item.is_active ? 0 : 1 });
        load();
    };

    return (
        <div className="p-6">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">❓ คำถามที่พบบ่อย</h1>
                    <p className="text-gray-500 text-sm mt-1">จัดการ FAQ บนเว็บไซต์</p>
                </div>
                <button onClick={openAdd} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition">
                    <Plus size={16} /> เพิ่มคำถาม
                </button>
            </div>

            {loading ? (
                <div className="space-y-3">{[1, 2, 3].map(i => <div key={i} className="bg-gray-100 rounded-2xl h-16 animate-pulse" />)}</div>
            ) : items.length === 0 ? (
                <div className="text-center py-20 text-gray-400">
                    <HelpCircle size={48} className="mx-auto mb-3 opacity-20" />
                    <p>ยังไม่มีคำถาม กด "เพิ่มคำถาม" เพื่อเริ่มต้น</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {Object.entries(grouped).map(([cat, faqs]) => (
                        <div key={cat} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                            <button
                                onClick={() => setExpandedCat(expandedCat === cat ? null : cat)}
                                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition"
                            >
                                <span className="font-bold text-gray-800 flex items-center gap-2">
                                    <div className="w-1 h-5 bg-blue-600 rounded-full" />
                                    {cat}
                                    <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full">{faqs.length}</span>
                                </span>
                                <ChevronDown size={16} className={`text-gray-400 transition-transform ${expandedCat === cat ? 'rotate-180' : ''}`} />
                            </button>
                            {expandedCat === cat && (
                                <div className="border-t border-gray-100 divide-y divide-gray-50">
                                    {faqs.map(item => (
                                        <div key={item.id} className={`px-5 py-3 flex items-start gap-3 ${!item.is_active ? 'opacity-50' : ''}`}>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-medium text-gray-800 text-sm">{item.question}</p>
                                                <p className="text-gray-500 text-xs mt-1 line-clamp-2">{item.answer}</p>
                                            </div>
                                            <div className="flex gap-1 flex-shrink-0">
                                                <button onClick={() => toggleActive(item)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400">
                                                    {item.is_active ? <Eye size={14} /> : <EyeOff size={14} />}
                                                </button>
                                                <button onClick={() => openEdit(item)} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500"><Pencil size={14} /></button>
                                                <button onClick={() => remove(item.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"><Trash2 size={14} /></button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {/* Modal */}
            {modal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl">
                        <div className="flex items-center justify-between p-5 border-b">
                            <h2 className="font-bold text-lg">{modal === 'add' ? 'เพิ่มคำถาม' : 'แก้ไขคำถาม'}</h2>
                            <button onClick={closeModal}><X size={20} /></button>
                        </div>
                        <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">หมวดหมู่</label>
                                <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}
                                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                                    {CATS.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">คำถาม *</label>
                                <textarea rows={2} value={form.question} onChange={e => setForm(p => ({ ...p, question: e.target.value }))}
                                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">คำตอบ *</label>
                                <textarea rows={4} value={form.answer} onChange={e => setForm(p => ({ ...p, answer: e.target.value }))}
                                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">ลำดับ</label>
                                    <input type="number" value={form.sort_order} onChange={e => setForm(p => ({ ...p, sort_order: +e.target.value }))}
                                        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                                </div>
                                <div className="flex items-end pb-2">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="checkbox" checked={!!form.is_active} onChange={e => setForm(p => ({ ...p, is_active: e.target.checked ? 1 : 0 }))} className="w-4 h-4" />
                                        <span className="text-sm text-gray-700">แสดงบนเว็บ</span>
                                    </label>
                                </div>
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
