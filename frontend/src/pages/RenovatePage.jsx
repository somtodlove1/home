import React, { useState, useEffect, useRef } from 'react';
import Navbar from '../components/home/Navbar';

// ข้อมูลจำลองหมวดหมู่บริการรีโนเวท
const renovationServices = [
  {
    id: 'kitchen',
    title: 'รีโนเวทห้องครัว (Kitchen)',
    desc: 'เปลี่ยนครัวปูนเก่าให้เป็นครัวโมเดิร์น ฟังก์ชันครบ',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'bathroom',
    title: 'รีโนเวทห้องน้ำ (Bathroom)',
    desc: 'ปรับปรุงห้องน้ำใหม่ แก้ปัญหารั่วซึม เปลี่ยนสุขภัณฑ์',
    image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'fullhouse',
    title: 'รีโนเวททั้งหลัง (Full Renovation)',
    desc: 'ชุบชีวิตบ้านมือสอง หรือบ้านเก่า ให้เหมือนบ้านใหม่',
    image: 'https://images.unsplash.com/photo-1574359411659-15573a216701?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'addon',
    title: 'งานต่อเติม (Extension)',
    desc: 'ต่อเติมครัวไทยหลังบ้าน, โรงจอดรถ, ห้องอเนกประสงค์',
    image: 'https://images.unsplash.com/photo-1595846519845-68e298c2edd8?q=80&w=600&auto=format&fit=crop'
  }
];

const RenovatePage = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const fileInputRef = useRef(null);
  const [selectedService, setSelectedService] = useState(null);
  const [previewUrls, setPreviewUrls] = useState([]);
  
  const [formData, setFormData] = useState({
    name: '', phone: '', budget: '', detail: ''
  });

  // ฟังก์ชันเมื่อกดเลือกหมวดหมู่บริการ
  const handleSelectService = (service) => {
    setSelectedService(service);
    document.getElementById('renovate-form').scrollIntoView({ behavior: 'smooth' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;
    const newPreviewUrls = files.map(file => URL.createObjectURL(file));
    setPreviewUrls(prev => [...prev, ...newPreviewUrls]);
  };

  const removeFile = (index) => {
    const newUrls = [...previewUrls];
    URL.revokeObjectURL(newUrls[index]);
    newUrls.splice(index, 1);
    setPreviewUrls(newUrls);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("ขอบคุณครับ เราได้รับข้อมูลความต้องการรีโนเวทของคุณแล้ว จะรีบติดต่อกลับครับ");
  };

  return (
    <div className="font-sans text-gray-800 bg-gray-50 min-h-screen pb-20">
      <Navbar />

      {/* --- 1. HERO SECTION --- */}
      <div className="relative w-full h-[400px] md:h-[500px] mt-16 md:mt-20">
        <img 
          src="https://images.unsplash.com/photo-1537726235470-8504e3beef77?q=80&w=2070&auto=format&fit=crop" 
          alt="Renovation" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-600/40 flex flex-col justify-center px-6 md:px-20 text-white">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
            เปลี่ยนบ้านเก่า...ให้เป็นบ้านในฝัน <br/>
            บริการรีโนเวทและต่อเติมครบวงจร
          </h1>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl">
            ยกระดับคุณภาพชีวิตด้วยการปรับปรุงที่อยู่อาศัย โดยทีมช่างมืออาชีพ <br className="hidden md:block"/> 
            คุมงบประมาณได้ งานเสร็จตรงเวลา
          </p>
        </div>
      </div>

      {/* --- 2. SERVICES CATEGORY --- */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-blue-900">คุณสนใจงานรีโนเวทด้านไหน?</h2>
            <p className="text-gray-500 mt-2">เลือกหมวดหมู่เพื่อเริ่มปรึกษา หรือกรอกรายละเอียดด้านล่างได้เลย</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {renovationServices.map((service) => (
                <div 
                    key={service.id}
                    onClick={() => handleSelectService(service)}
                    className={`group cursor-pointer bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border-2
                    ${selectedService?.id === service.id ? 'border-orange-500 ring-2 ring-orange-100' : 'border-transparent'}
                    `}
                >
                    <div className="h-48 overflow-hidden relative">
                        <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500"/>
                        {selectedService?.id === service.id && (
                            <div className="absolute inset-0 bg-orange-500/20 flex items-center justify-center">
                                <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold">✓ เลือกแล้ว</span>
                            </div>
                        )}
                    </div>
                    <div className="p-5">
                        <h3 className="text-lg font-bold text-blue-900 mb-2">{service.title}</h3>
                        <p className="text-gray-500 text-sm">{service.desc}</p>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* --- 3. INQUIRY FORM --- */}
      <div id="renovate-form" className="bg-blue-900 py-16 text-white scroll-mt-20">
        <div className="container mx-auto px-4 md:px-20">
            
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
                
                {/* Text Content (Left) */}
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-3xl font-bold">
                        ส่งข้อมูลเพื่อประเมินราคาฟรี
                    </h2>
                    <p className="text-blue-200 text-lg font-light leading-relaxed">
                        เล่าความต้องการของคุณให้เราฟัง ยิ่งมีรายละเอียดและรูปภาพสภาพปัจจุบันมากเท่าไหร่ เรายิ่งประเมินได้แม่นยำขึ้นเท่านั้น
                    </p>
                    
                    <div className="bg-blue-800/50 p-6 rounded-xl border border-blue-700 mt-8">
                        <h4 className="font-bold text-orange-300 mb-3 flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                            ทำไมต้องรีโนเวทกับเรา?
                        </h4>
                        <ul className="space-y-2 text-blue-100 text-sm">
                            <li>✓ ทีมงานมืออาชีพ ประสบการณ์สูง</li>
                            <li>✓ ใช้วัสดุคุณภาพ มาตรฐาน มอก.</li>
                            <li>✓ มีสัญญาชัดเจน ไม่ทิ้งงาน</li>
                            <li>✓ รับประกันผลงานหลังส่งมอบ</li>
                        </ul>
                    </div>
                </div>

                {/* Form (Right) */}
                <form onSubmit={handleSubmit} className="lg:col-span-3 bg-white rounded-2xl p-8 shadow-2xl text-gray-800">
                    <h3 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-4 flex flex-col">
                        <span>ข้อมูลความต้องการ</span>
                        {selectedService && (
                            <span className="text-sm text-orange-500 font-normal mt-1">
                                กำลังติดต่อเรื่อง: <span className="font-bold">{selectedService.title}</span>
                            </span>
                        )}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block text-sm font-bold text-gray-600 mb-1">ชื่อผู้ติดต่อ</label>
                            <input type="text" name="name" onChange={handleChange} className="w-full bg-gray-100 rounded-lg p-3 focus:ring-2 focus:ring-blue-900 outline-none" placeholder="คุณ..." required />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-600 mb-1">เบอร์โทรศัพท์ / Line ID</label>
                            <input type="text" name="phone" onChange={handleChange} className="w-full bg-gray-100 rounded-lg p-3 focus:ring-2 focus:ring-blue-900 outline-none" placeholder="ติดต่อกลับได้สะดวก" required />
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-bold text-gray-600 mb-1">งบประมาณโดยประมาณ (ถ้ามี)</label>
                        <input type="text" name="budget" onChange={handleChange} className="w-full bg-gray-100 rounded-lg p-3 focus:ring-2 focus:ring-blue-900 outline-none" placeholder="เช่น 5 แสน - 1 ล้านบาท" />
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-bold text-gray-600 mb-2">
                            รายละเอียดความต้องการ / ปัญหาที่พบ
                        </label>
                        <textarea name="detail" onChange={handleChange} className="w-full bg-gray-100 rounded-lg p-4 h-32 focus:ring-2 focus:ring-blue-900 outline-none resize-none text-sm"
                            placeholder="เช่น ต้องการทำครัวใหม่รื้อของเดิม, ห้องน้ำชั้น 2 น้ำรั่วซึมลงฝ้า, อยากต่อเติมหลังคาโรงรถหน้าบ้าน..."
                        ></textarea>
                    </div>

                    {/* Image Upload Section */}
                    <div className="mb-8">
                        <label className="block text-sm font-bold text-gray-700 mb-2 flex justify-between">
                            <span>ภาพถ่ายสภาพปัจจุบัน (สำคัญมาก)</span>
                            <span className="font-normal text-gray-400 text-xs">เลือกได้หลายรูป</span>
                        </label>
                        
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center bg-gray-50 hover:bg-gray-100 transition cursor-pointer"
                             onClick={() => fileInputRef.current.click()}
                        >
                            <input type="file" multiple accept="image/*" className="hidden" ref={fileInputRef} onChange={handleFileChange} />
                            <div className="flex flex-col items-center text-gray-500">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mb-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <span className="text-sm font-medium">คลิกเพื่อแนบรูปภาพหน้างาน</span>
                            </div>
                        </div>

                        {/* Image Previews */}
                        {previewUrls.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-4">
                                {previewUrls.map((url, index) => (
                                    <div key={index} className="relative w-20 h-20 rounded-lg overflow-hidden shadow-md border border-gray-200">
                                        <img src={url} alt="Preview" className="w-full h-full object-cover" />
                                        <button type="button" onClick={() => removeFile(index)} className="absolute top-0 right-0 bg-red-500 text-white w-5 h-5 flex items-center justify-center text-xs rounded-bl-lg">×</button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white text-lg font-bold py-4 rounded-xl shadow-xl transition transform hover:-translate-y-1 flex items-center justify-center gap-2">
                        <span>ส่งข้อมูลให้ประเมิน</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                    </button>

                </form>
            </div>
        </div>
      </div>

    </div>
  );
};

export default RenovatePage;