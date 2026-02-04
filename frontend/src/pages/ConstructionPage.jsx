import React, { useState, useEffect } from 'react';
import Navbar from '../components/home/Navbar';

// --- 1. ฐานข้อมูลตัวเลือก (เพิ่มหมวดที่ 5: ส่วนเพิ่มเติม) ---
const houseParts = {
  roof: {
    title: "1. งานหลังคา (Roof)",
    desc: "เลือกทรงหลังคาที่คุณชอบ หรือแนบรูปทรงที่ต้องการ",
    options: [
      { id: 'gable', name: 'ทรงจั่ว (Gable)', img: 'https://images.unsplash.com/photo-1628624747186-a941c476b7ef?q=80&w=400' },
      { id: 'hip', name: 'ทรงปั้นหยา (Hip)', img: 'https://images.unsplash.com/photo-1599809275671-b5942cabc7a2?q=80&w=400' },
      { id: 'flat', name: 'ทรงแบน (Flat)', img: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=400' },
    ]
  },
  wall: {
    title: "2. งานผนัง (Wall)",
    desc: "เลือกวัสดุหรือสีผนังภายนอก",
    options: [
      { id: 'paint', name: 'ทาสีเรียบ', img: 'https://images.unsplash.com/photo-1562663474-6cbb3eaa4d14?q=80&w=400' },
      { id: 'loft', name: 'ปูนเปลือย (Loft)', img: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=400' },
      { id: 'wood', name: 'ไม้ตกแต่ง', img: 'https://images.unsplash.com/photo-1595846519845-68e298c2edd8?q=80&w=400' },
    ]
  },
  door: {
    title: "3. ประตูหน้าบ้าน (Main Door)",
    desc: "หน้าตาของบ้าน ประตูทางเข้าหลัก",
    options: [
      { id: 'wood_door', name: 'ไม้บานคู่', img: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?q=80&w=400' },
      { id: 'glass', name: 'กระจกบานเลื่อน', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=400' },
      { id: 'steel', name: 'ประตูนิรภัย', img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=400' },
    ]
  },
  floor: {
    title: "4. พื้นภายใน (Flooring)",
    desc: "วัสดุปูพื้นภายในตัวบ้าน",
    options: [
      { id: 'tile', name: 'กระเบื้อง', img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?q=80&w=400' },
      { id: 'spc', name: 'กระเบื้องยาง SPC', img: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=400' },
    ]
  },
  // ✅ เพิ่มหมวดนี้ตามคำขอ: ส่วนเพิ่มเติม
  others: {
    title: "5. ส่วนเพิ่มเติม (Others)",
    desc: "รั้ว, โรงจอดรถ, สระว่ายน้ำ หรือสิ่งก่อสร้างอื่นๆ",
    options: [
      { id: 'garage', name: 'โรงจอดรถ', img: 'https://images.unsplash.com/photo-1583850756763-74b62f2774c5?q=80&w=400' },
      { id: 'pool', name: 'สระว่ายน้ำ', img: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=400' },
      { id: 'fence', name: 'รั้ว/สวน', img: 'https://images.unsplash.com/photo-1558211583-d26f610c1eb1?q=80&w=400' },
    ]
  }
};

const ConstructionPage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const [activeTab, setActiveTab] = useState('roof'); 
  
  // State เก็บข้อมูล (เพิ่ม others เข้าไป)
  const [selections, setSelections] = useState({
    roof: { selectedId: null, note: '', customFile: null, previewUrl: null },
    wall: { selectedId: null, note: '', customFile: null, previewUrl: null },
    door: { selectedId: null, note: '', customFile: null, previewUrl: null },
    floor: { selectedId: null, note: '', customFile: null, previewUrl: null },
    others: { selectedId: null, note: '', customFile: null, previewUrl: null }, // ✅ เพิ่ม State สำหรับ others
  });

  const [contactInfo, setContactInfo] = useState({
    name: '', phone: '', budget: '' // เอา extraRequirement ออก เพราะไปอยู่ใน Tab 5 แล้ว
  });

  // --- Functions ---
  const handleSelectOption = (category, id) => {
    setSelections(prev => ({
      ...prev,
      [category]: { ...prev[category], selectedId: id }
    }));
  };

  const handleNoteChange = (category, text) => {
    setSelections(prev => ({
      ...prev,
      [category]: { ...prev[category], note: text }
    }));
  };

  const handleFileChange = (category, e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setSelections(prev => ({
        ...prev,
        [category]: { ...prev[category], customFile: file, previewUrl: url }
      }));
    }
  };

  const removeFile = (category) => {
    setSelections(prev => ({
      ...prev,
      [category]: { ...prev[category], customFile: null, previewUrl: null }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalData = {
      customer: contactInfo,
      specs: selections
    };
    console.log("Submitting Data:", finalData);
    alert("บันทึกข้อมูลเรียบร้อย! เราได้รับแบบส่วนเพิ่มเติมและรูปภาพของคุณแล้ว");
  };

  return (
    <div className="font-sans text-gray-800 bg-gray-50 min-h-screen pb-20">
      <Navbar />

      {/* Hero Header */}
      <div className="pt-24 pb-12 bg-blue-900 text-white text-center px-4">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">ออกแบบบ้านในฝัน (Custom Builder)</h1>
        <p className="text-blue-200">เลือกสเปคที่ชอบ หรืออัปโหลดแบบที่ใช่ เราจัดให้ได้ทุกส่วน</p>
      </div>

      <div className="container mx-auto px-4 -mt-8">
        <div className="bg-white rounded-xl shadow-xl overflow-hidden min-h-[600px] flex flex-col lg:flex-row">
            
            {/* 1. LEFT SIDEBAR (Menu) */}
            <div className="lg:w-1/4 bg-gray-100 border-r border-gray-200">
                <div className="p-4">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">ขั้นตอนการเลือก</h3>
                    <div className="space-y-2">
                        {Object.keys(houseParts).map((key, index) => {
                            const item = selections[key];
                            const hasData = item.selectedId || item.customFile || item.note;
                            
                            return (
                                <button
                                    key={key}
                                    onClick={() => setActiveTab(key)}
                                    className={`w-full text-left px-4 py-3 rounded-lg flex justify-between items-center transition-all
                                    ${activeTab === key ? 'bg-blue-900 text-white shadow-md' : 'hover:bg-gray-200 text-gray-600'}
                                    ${hasData && activeTab !== key ? 'bg-green-50 text-green-700 border border-green-200' : ''}
                                    `}
                                >
                                    <span className="font-bold text-sm md:text-base">{houseParts[key].title}</span>
                                    {hasData && <span className="text-xs">✅</span>}
                                </button>
                            );
                        })}
                    </div>
                </div>
                
                {/* Summary Mini Box */}
                <div className="hidden lg:block p-4 mt-auto">
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-100 text-sm">
                        <p className="font-bold text-blue-900 mb-2">สถานะการเลือก</p>
                        <ul className="space-y-1 text-gray-600">
                           {Object.keys(houseParts).map(k => (
                               <li key={k} className="flex justify-between">
                                   <span>{houseParts[k].title.split(' ')[2]}</span>
                                   <span className={selections[k].selectedId || selections[k].customFile ? "text-green-600 font-bold" : "text-gray-400"}>
                                       {selections[k].selectedId || selections[k].customFile ? "ระบุแล้ว" : "-"}
                                   </span>
                               </li>
                           ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* 2. RIGHT CONTENT (Builder Area) */}
            <div className="lg:w-3/4 p-6 md:p-8 overflow-y-auto max-h-[800px]">
                
                {/* Header of Section */}
                <div className="mb-6 border-b border-gray-100 pb-4">
                    <h2 className="text-2xl font-bold text-gray-800">{houseParts[activeTab].title}</h2>
                    <p className="text-gray-500">{houseParts[activeTab].desc}</p>
                </div>

                {/* --- A. เลือกแบบมาตรฐาน (Preset Options) --- */}
                <div className="mb-8">
                    <h3 className="font-bold text-gray-700 mb-3 flex items-center gap-2">
                        <span className="bg-gray-200 text-gray-700 w-6 h-6 rounded-full flex items-center justify-center text-xs">A</span>
                        เลือกรูปแบบมาตรฐาน (หรือไอเดียเบื้องต้น)
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {houseParts[activeTab].options.map((option) => (
                            <div 
                                key={option.id}
                                onClick={() => handleSelectOption(activeTab, option.id)}
                                className={`cursor-pointer rounded-lg overflow-hidden border-2 transition-all relative
                                ${selections[activeTab].selectedId === option.id 
                                    ? 'border-orange-500 ring-2 ring-orange-100 shadow-lg' 
                                    : 'border-gray-100 hover:border-blue-300'}
                                `}
                            >
                                <img src={option.img} className="w-full h-32 object-cover" alt={option.name} />
                                <div className="p-3 text-center text-sm font-bold text-gray-700">{option.name}</div>
                                {selections[activeTab].selectedId === option.id && (
                                    <div className="absolute top-2 right-2 bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">✓</div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* --- B. ส่วนเพิ่มเติม (Custom Details & Upload) --- */}
                <div className="bg-orange-50 rounded-xl p-5 border border-orange-200">
                    <h3 className="font-bold text-orange-800 mb-3 flex items-center gap-2">
                        <span className="bg-orange-200 text-orange-800 w-6 h-6 rounded-full flex items-center justify-center text-xs">B</span>
                        {/* เปลี่ยนข้อความให้ดูเข้ากับหมวด Others */}
                        {activeTab === 'others' 
                            ? "ใส่รายละเอียดสิ่งที่คุณต้องการ + แนบรูปตัวอย่าง" 
                            : "รายละเอียดเพิ่มเติม / หรือมีแบบของตัวเอง"}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* 1. ช่องพิมพ์รายละเอียด */}
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">
                                รายละเอียด {activeTab === 'others' ? '(ระบุได้เต็มที่)' : '(เช่น สี, ยี่ห้อ, ลวดลาย)'}
                            </label>
                            <textarea 
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-900 outline-none text-sm h-32 resize-none"
                                placeholder={activeTab === 'others' 
                                    ? "เช่น อยากได้สระว่ายน้ำระบบเกลือ ขนาด 3x8 เมตร, ทำโรงจอดรถแยก 2 คัน สไตล์โมเดิร์น..." 
                                    : `ระบุความต้องการเพิ่มเติมเกี่ยวกับ${houseParts[activeTab].title}...`}
                                value={selections[activeTab].note}
                                onChange={(e) => handleNoteChange(activeTab, e.target.value)}
                            ></textarea>
                        </div>

                        {/* 2. ช่องอัปโหลดรูป */}
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">
                                แนบรูปตัวอย่าง {activeTab === 'others' ? '(สระว่ายน้ำ/รั้ว ที่ชอบ)' : '(ถ้ามี)'}
                            </label>
                            
                            {!selections[activeTab].previewUrl ? (
                                <div 
                                    className="border-2 border-dashed border-gray-300 rounded-lg h-32 flex flex-col items-center justify-center bg-white cursor-pointer hover:bg-gray-50 transition"
                                    onClick={() => document.getElementById(`file-${activeTab}`).click()}
                                >
                                    <span className="text-gray-400 text-2xl">+</span>
                                    <span className="text-xs text-gray-500 mt-1">คลิกเพื่อเพิ่มรูป</span>
                                    <input 
                                        type="file" 
                                        id={`file-${activeTab}`} 
                                        className="hidden" 
                                        accept="image/*"
                                        onChange={(e) => handleFileChange(activeTab, e)}
                                    />
                                </div>
                            ) : (
                                <div className="relative h-32 rounded-lg overflow-hidden border border-gray-300 group">
                                    <img src={selections[activeTab].previewUrl} className="w-full h-full object-cover" alt="Preview" />
                                    <button 
                                        onClick={() => removeFile(activeTab)}
                                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition"
                                    >
                                        ×
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* ปุ่มถัดไป */}
                <div className="mt-8 flex justify-end">
                    {Object.keys(houseParts).indexOf(activeTab) < Object.keys(houseParts).length - 1 ? (
                         <button 
                            onClick={() => {
                                const keys = Object.keys(houseParts);
                                const nextIndex = keys.indexOf(activeTab) + 1;
                                setActiveTab(keys[nextIndex]);
                            }}
                            className="bg-blue-900 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-800 shadow-md"
                         >
                            ถัดไป (Next) &rarr;
                         </button>
                    ) : (
                        <button 
                            onClick={() => document.getElementById('final-form').scrollIntoView({ behavior: 'smooth' })}
                            className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700 animate-bounce shadow-md"
                         >
                            สรุปและส่งข้อมูล &darr;
                         </button>
                    )}
                </div>

            </div>
        </div>

        {/* --- 3. FINAL FORM (Contact) --- */}
        <div id="final-form" className="mt-12 bg-white rounded-xl shadow-lg p-6 md:p-10 border-t-4 border-green-600 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">ขั้นตอนสุดท้าย: ช่องทางติดต่อกลับ</h2>
            <p className="text-gray-500 mb-6">กรอกข้อมูลเพื่อให้ทีมงานติดต่อกลับเพื่อแจ้งราคาประเมินและรายละเอียดเพิ่มเติม</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">ชื่อ-นามสกุล</label>
                        <input type="text" className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-green-600" 
                            required 
                            placeholder="คุณ..."
                            onChange={(e) => setContactInfo({...contactInfo, name: e.target.value})}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">เบอร์โทรศัพท์ / Line ID</label>
                        <input type="tel" className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-green-600" 
                            required 
                            placeholder="08x-xxx-xxxx"
                            onChange={(e) => setContactInfo({...contactInfo, phone: e.target.value})}
                        />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-sm font-bold text-gray-700 mb-1">งบประมาณโดยประมาณ (ถ้ามี)</label>
                        <input type="text" className="w-full border border-gray-300 rounded p-3 focus:outline-none focus:border-green-600" 
                            placeholder="ระบุตัวเลข หรือ ช่วงราคาที่ตั้งไว้"
                            onChange={(e) => setContactInfo({...contactInfo, budget: e.target.value})}
                        />
                    </div>
                </div>

                <button type="submit" className="w-full bg-green-600 text-white font-bold text-lg py-4 rounded-xl hover:bg-green-700 shadow-xl transition transform hover:-translate-y-1">
                    ยืนยันการส่งแบบประเมินราคา
                </button>
            </form>
        </div>

      </div>
    </div>
  );
};

export default ConstructionPage;