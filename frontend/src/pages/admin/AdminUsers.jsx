import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Shield, Trash2, X, Search } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const roleBadge = {
    admin: 'bg-red-100 text-red-700',
    user: 'bg-slate-100 text-slate-600',
    teacher: 'bg-purple-100 text-purple-700',
    student: 'bg-blue-100 text-blue-700',
};

const roleLabel = {
    admin: 'ผู้ดูแลระบบ',
    user: 'ผู้ใช้ทั่วไป',
    teacher: 'คุณครู',
    student: 'นักเรียน',
};

const AdminUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [roleModal, setRoleModal] = useState(null);
    const [newRole, setNewRole] = useState('');

    useEffect(() => { fetchUsers(); }, []);

    const fetchUsers = async () => {
        try {
            const res = await axios.get(`${API}/users`);
            setUsers(res.data.data || []);
        } catch {
            setUsers([]);
        } finally {
            setLoading(false);
        }
    };

    const openRoleModal = (user) => {
        setRoleModal(user);
        setNewRole(user.role);
    };

    const saveRole = async () => {
        try {
            await axios.put(`${API}/users/${roleModal.id}/role`, { role: newRole });
            setRoleModal(null);
            fetchUsers();
        } catch (error) {
            alert('อัปเดตไม่สำเร็จ: ' + (error.response?.data?.message || error.message));
        }
    };

    const deleteUser = async (id, email) => {
        if (!window.confirm(`ยืนยันการลบผู้ใช้ ${email}?`)) return;
        try {
            await axios.delete(`${API}/users/${id}`);
            fetchUsers();
        } catch {
            alert('ลบไม่สำเร็จ');
        }
    };

    const filtered = users.filter(u =>
        u.name?.toLowerCase().includes(search.toLowerCase()) ||
        u.email?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl p-6 border border-slate-100">
                    <p className="text-3xl font-black text-slate-900">{users.length}</p>
                    <p className="text-sm text-slate-500 mt-1">ผู้ใช้ทั้งหมด</p>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-slate-100">
                    <p className="text-3xl font-black text-red-600">{users.filter(u => u.role === 'admin').length}</p>
                    <p className="text-sm text-slate-500 mt-1">ผู้ดูแลระบบ</p>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-slate-100">
                    <p className="text-3xl font-black text-purple-600">{users.filter(u => u.role === 'teacher').length}</p>
                    <p className="text-sm text-slate-500 mt-1">คุณครู</p>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-slate-100">
                    <p className="text-3xl font-black text-blue-600">{users.filter(u => u.role === 'student').length}</p>
                    <p className="text-sm text-slate-500 mt-1">นักเรียน</p>
                </div>
            </div>

            {/* Search */}
            <div className="relative">
                <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="ค้นหาชื่อหรืออีเมล..."
                    className="w-full bg-white rounded-2xl pl-14 pr-6 py-4 border border-slate-100 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
            </div>

            {/* Table */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                {loading ? (
                    <div className="p-20 text-center text-slate-400">กำลังโหลด...</div>
                ) : filtered.length === 0 ? (
                    <div className="p-20 text-center">
                        <Users size={48} className="mx-auto text-slate-300 mb-4" />
                        <p className="text-slate-500 font-bold">ไม่พบผู้ใช้</p>
                    </div>
                ) : (
                    <table className="w-full">
                        <thead>
                            <tr className="bg-slate-50 border-b border-slate-100">
                                <th className="text-left px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">ผู้ใช้</th>
                                <th className="text-left px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Role</th>
                                <th className="text-left px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">วันที่สมัคร</th>
                                <th className="px-6 py-4"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(user => (
                                <tr key={user.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                                                {user.name?.charAt(0)?.toUpperCase() || user.email?.charAt(0)?.toUpperCase() || '?'}
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-800">{user.name || '-'}</p>
                                                <p className="text-xs text-slate-400">{user.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${roleBadge[user.role] || roleBadge.user}`}>
                                            <Shield size={10} />
                                            {roleLabel[user.role] || user.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-400">
                                        {user.created_at ? new Date(user.created_at).toLocaleDateString('th-TH') : '-'}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex gap-2 justify-end">
                                            <button onClick={() => openRoleModal(user)} className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold text-slate-600 hover:bg-blue-100 hover:text-blue-600 transition-colors">
                                                เปลี่ยน Role
                                            </button>
                                            <button onClick={() => deleteUser(user.id, user.email)} className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center hover:bg-red-100 text-slate-500 hover:text-red-600"><Trash2 size={14} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* ==================== Role Modal ==================== */}
            {roleModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setRoleModal(null)}>
                    <div className="bg-white rounded-3xl w-full max-w-md p-8" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-black text-slate-900">เปลี่ยน Role</h2>
                            <button onClick={() => setRoleModal(null)} className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center hover:bg-slate-200"><X size={18} /></button>
                        </div>

                        <div className="mb-6">
                            <p className="text-sm text-slate-500">ผู้ใช้: <strong className="text-slate-800">{roleModal.email}</strong></p>
                        </div>

                        <div className="space-y-3">
                            {Object.entries(roleLabel).map(([key, label]) => (
                                <button
                                    key={key}
                                    onClick={() => setNewRole(key)}
                                    className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left ${newRole === key ? 'border-blue-500 bg-blue-50' : 'border-slate-100 hover:border-slate-200'
                                        }`}
                                >
                                    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${roleBadge[key]}`}>
                                        <Shield size={10} />
                                        {label}
                                    </span>
                                    {newRole === key && <span className="ml-auto text-blue-600 text-xs font-bold">✓ เลือกอยู่</span>}
                                </button>
                            ))}
                        </div>

                        <div className="flex justify-end gap-3 mt-8">
                            <button onClick={() => setRoleModal(null)} className="px-8 py-3 rounded-2xl border border-slate-200 text-slate-600 font-bold text-sm hover:bg-slate-50">ยกเลิก</button>
                            <button onClick={saveRole} className="px-8 py-3 rounded-2xl bg-blue-600 text-white font-bold text-sm shadow-lg shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all">
                                บันทึก
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminUsers;
