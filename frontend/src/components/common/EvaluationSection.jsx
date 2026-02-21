import React, { useState } from 'react';
import axios from 'axios';
import { Send } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const EvaluationSection = () => {
  const [form, setForm] = useState({ name: '', address: '', phone: '', description: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) { setError('กรุณากรอกชื่อและเบอร์โทร'); return; }
    setError('');
    setLoading(true);
    try {
      await axios.post(`${API}/requests`, {
        name: form.name,
        phone: form.phone,
        address: form.address,
        description: form.description,
        request_type: 'renovation',
      });
      setSuccess(true);
      setForm({ name: '', address: '', phone: '', description: '' });
    } catch {
      setError('เกิดข้อผิดพลาด กรุณาลองใหม่');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="evaluation-form" className="py-16 px-4 bg-gray-50 overflow-hidden">
      <div className="container mx-auto max-w-6xl relative flex items-center justify-center min-h-[400px]">

        {/* รูปพื้นหลัง */}
        <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-[45%] h-[90%] rounded-3xl overflow-hidden shadow-xl z-0">
          <img
            src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80"
            alt="ช่างซ่อม"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Card ฟอร์ม */}
        <div className="relative z-10 w-full lg:w-[65%] lg:ml-auto bg-[#0F4C81] rounded-[30px] p-8 md:p-10 shadow-2xl text-white">

          {success ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-4">✅</div>
              <h3 className="text-2xl font-bold mb-2">ส่งข้อมูลสำเร็จ!</h3>
              <p className="text-blue-200 mb-6">ทีมงานจะติดต่อกลับโดยเร็วที่สุด</p>
              <button onClick={() => setSuccess(false)} className="bg-white text-[#0F4C81] px-8 py-2 rounded-full font-bold hover:bg-gray-100 transition">
                ส่งอีกรายการ
              </button>
            </div>
          ) : (
            <>
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center lg:text-left">
                ส่งข้อมูลประเมินราคาซ่อมเพิ่มเติม
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-1 pl-2">ชื่อ-นามสกุล *</label>
                    <input
                      name="name" value={form.name} onChange={handleChange} required
                      className="w-full rounded-full px-4 py-2 text-gray-800 outline-none focus:ring-2 focus:ring-blue-300"
                      placeholder="ชื่อของคุณ"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 pl-2">ที่อยู่</label>
                    <input
                      name="address" value={form.address} onChange={handleChange}
                      className="w-full rounded-full px-4 py-2 text-gray-800 outline-none focus:ring-2 focus:ring-blue-300"
                      placeholder="ที่อยู่หน้างาน"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 pl-2">เบอร์โทรศัพท์ *</label>
                    <input
                      name="phone" value={form.phone} onChange={handleChange} required
                      className="w-full rounded-full px-4 py-2 text-gray-800 outline-none focus:ring-2 focus:ring-blue-300"
                      placeholder="08x-xxx-xxxx"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 pl-2">รายละเอียดงาน</label>
                    <input
                      name="description" value={form.description} onChange={handleChange}
                      className="w-full rounded-full px-4 py-2 text-gray-800 outline-none focus:ring-2 focus:ring-blue-300"
                      placeholder="อธิบายงานที่ต้องการ"
                    />
                  </div>
                </div>

                {error && <p className="text-red-200 text-sm text-center">{error}</p>}

                <div className="flex justify-end mt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center justify-center gap-2 bg-white text-[#0F4C81] px-8 py-2.5 rounded-full font-bold hover:bg-gray-100 transition disabled:opacity-60"
                  >
                    <Send size={18} />
                    {loading ? 'กำลังส่ง...' : 'ส่งข้อมูล'}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default EvaluationSection;