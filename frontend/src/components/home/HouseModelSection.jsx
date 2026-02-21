import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const HouseModelSection = () => {
  const [houses, setHouses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API}/houses`)
      .then(res => setHouses(res.data.data || []))
      .catch(() => setHouses([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-blue-900 mb-8">แบบบ้านยอดนิยม</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden animate-pulse">
              <div className="h-64 bg-gray-200" />
              <div className="p-6 space-y-3">
                <div className="h-5 bg-gray-200 rounded w-3/4" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
                <div className="h-10 bg-gray-200 rounded" />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (houses.length === 0) {
    return (
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-blue-900 mb-8">แบบบ้านยอดนิยม</h2>
        <div className="text-center py-16 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
          <p className="text-gray-500 text-lg">ยังไม่มีแบบบ้านในระบบ</p>
          <p className="text-gray-400 text-sm mt-1">Admin สามารถเพิ่มแบบบ้านได้ที่หน้าจัดการแบบบ้าน</p>
        </div>
      </section>
    );
  }

  return (
    <section className="container mx-auto px-4 py-16">
      <div className="flex justify-between items-end mb-8">
        <h2 className="text-3xl font-bold text-blue-900">แบบบ้านยอดนิยม</h2>
        <p className="text-sm text-gray-400">{houses.length} แบบบ้าน</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {houses.slice(0, 6).map((house) => (
          <div key={house.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition group">
            {/* รูปภาพ */}
            <div className="h-64 overflow-hidden relative bg-gray-100">
              {house.image_url ? (
                <img
                  src={house.image_url}
                  alt={house.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-300">
                  <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
                  </svg>
                </div>
              )}
              {house.floors >= 2 && (
                <span className="absolute top-3 left-3 bg-blue-900 text-white text-xs px-2 py-1 rounded font-medium">
                  {house.floors} ชั้น
                </span>
              )}
            </div>

            {/* ข้อมูล */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800">{house.name}</h3>
              <p className="text-blue-600 font-semibold mt-1">
                {house.price
                  ? `เริ่มต้น ฿${Number(house.price).toLocaleString()}`
                  : 'ติดต่อสอบถามราคา'}
              </p>
              {(house.bedrooms || house.bathrooms || house.area) && (
                <div className="flex gap-4 mt-2 text-sm text-gray-500">
                  {house.bedrooms > 0 && <span>🛏 {house.bedrooms} ห้องนอน</span>}
                  {house.bathrooms > 0 && <span>🚿 {house.bathrooms} ห้องน้ำ</span>}
                  {house.area > 0 && <span>📐 {house.area} ตร.ม.</span>}
                </div>
              )}
              <Link to={`/house-model/${house.id}`}>
                <button className="mt-4 w-full border border-blue-900 text-blue-900 py-2 rounded hover:bg-blue-900 hover:text-white transition font-medium">
                  ดูรายละเอียด
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {houses.length > 6 && (
        <div className="text-center mt-10">
          <p className="text-gray-400 text-sm">แสดง 6 จาก {houses.length} แบบบ้าน</p>
        </div>
      )}
    </section>
  );
};

export default HouseModelSection;