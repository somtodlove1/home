import React, { useState, useEffect } from "react";
import Footer from "../components/home/Footer";
import Navbar from "../components/home/Navbar";

const AboutSection = () => {
  const [pageContent, setPageContent] = useState(null);
  const [portfolioItems, setPortfolioItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // จำลอง Data (เหมือนเดิม)
    const fetchData = async () => {
      try {
        setLoading(true);
        const mockTextData = {
          title: "Building Dreams",
          thTitle: "สร้างบ้านด้วยความเข้าใจ",
          subTitle: "สิทธิทองคำดี ก่อสร้าง",
          alias: "โอเสือกิม",
          description:
            "ด้วยประสบการณ์กว่า 50 ปี เรามุ่งมั่นสร้างสรรค์งานก่อสร้างที่มีคุณภาพ ใส่ใจในทุกรายละเอียดเสมือนบ้านของเราเอง เพื่อส่งมอบความสุขและความมั่นคงให้กับผู้อยู่อาศัย",
          stats: [
            { label: "Years Experience", value: "50+" },
            { label: "Projects Done", value: "120+" },
            { label: "Satisfied Clients", value: "100%" },
          ],
        };

        const mockPortfolioData = [
          {
            id: 1,
            title: "Modern Luxury Kitchen",
            category: "Interior",
            img: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=600",
          },
          {
            id: 2,
            title: "Steel Structure Roof",
            category: "Structure",
            img: "https://images.unsplash.com/photo-1632759145351-1d592919f522?q=80&w=600",
          },
          {
            id: 3,
            title: "Premium Parquet",
            category: "Flooring",
            img: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=600",
          },
          {
            id: 4,
            title: "Condo Renovation",
            category: "Renovation",
            img: "https://images.unsplash.com/photo-1484154218962-a1c002085aac?q=80&w=600",
          },
          {
            id: 5,
            title: "Grand Hall Tiling",
            category: "Flooring",
            img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600",
          },
          {
            id: 6,
            title: "Curved Steel Balcony",
            category: "Exterior",
            img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=600",
          },
        ];

        setTimeout(() => {
          setPageContent(mockTextData);
          setPortfolioItems(mockPortfolioData);
          setLoading(false);
        }, 500);
      } catch (error) {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading)
    return (
      <div className="h-screen flex items-center justify-center text-blue-600">
        Loading...
      </div>
    );

  return (
    <div className="font-sans text-gray-800 bg-gray-50 min-h-screen pb-20">
      <Navbar />

      <div className="font-sans text-gray-700 bg-white">
        {/* --- Section 1: Clean Split Header (สว่าง มองง่าย) --- */}
        <div className="bg-slate-50 relative overflow-hidden">
          {/* Decorative Circle Background */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50"></div>

          <div className="container mx-auto px-6 py-16 md:py-24">
            <div className="flex flex-col-reverse md:flex-row items-center gap-12">
              {/* Left: Text Content */}
              <div className="md:w-1/2 z-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-10 h-[2px] bg-blue-600"></div>
                  <span className="text-blue-600 font-bold uppercase tracking-wider text-sm">
                    Since 1974
                  </span>
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-4">
                  {pageContent.title} <br />
                  <span className="text-blue-700">{pageContent.thTitle}</span>
                </h1>

                <h2 className="text-xl text-gray-500 font-medium mb-6">
                  {pageContent.subTitle}{" "}
                  <span className="text-gray-400 font-normal">
                    ({pageContent.alias})
                  </span>
                </h2>

                <p className="text-gray-600 leading-relaxed text-lg mb-8 max-w-lg">
                  {pageContent.description}
                </p>

                {/* Stats Box */}
                <div className="grid grid-cols-3 gap-4 border-t border-gray-200 pt-6">
                  {pageContent.stats.map((stat, index) => (
                    <div key={index}>
                      <h4 className="text-2xl font-bold text-blue-700">
                        {stat.value}
                      </h4>
                      <p className="text-xs text-gray-500 uppercase mt-1">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Clean Image with Rounded Corners */}
              <div className="md:w-1/2 z-10">
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800"
                    alt="Construction Hero"
                    className="rounded-2xl shadow-xl w-full object-cover h-[400px] md:h-[500px]"
                  />
                  {/* Small Floating Card */}
                  <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg hidden md:block border-l-4 border-blue-600">
                    <p className="text-sm font-bold text-gray-800">
                      Professional Team
                    </p>
                    <p className="text-xs text-gray-500">Ready to serve you</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- Section 2: Minimal Gallery (พื้นหลังขาว ดูสบายตา) --- */}
        <div className="bg-white py-20 px-6">
          <div className="container mx-auto">
            {/* Heading */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
              <div>
                <h3 className="text-blue-600 font-bold uppercase text-sm tracking-wider mb-2">
                  Our Portfolio
                </h3>
                <h2 className="text-3xl font-bold text-gray-900">
                  ผลงานที่ผ่านมาของเรา
                </h2>
              </div>
              <a
                href="#"
                className="text-gray-500 hover:text-blue-600 transition-colors mt-4 md:mt-0 flex items-center gap-2 group"
              >
                ดูทั้งหมด
                <span className="group-hover:translate-x-1 transition-transform">
                  &rarr;
                </span>
              </a>
            </div>

            {/* Grid Items */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {portfolioItems.map((item) => (
                <div key={item.id} className="group cursor-pointer">
                  {/* Image Box */}
                  <div className="rounded-xl overflow-hidden h-64 mb-4 relative shadow-sm hover:shadow-md transition-shadow">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-blue-800 shadow-sm">
                      {item.category}
                    </div>
                  </div>

                  {/* Text Content (อยู่ด้านล่าง ไม่บังรูป) */}
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      โครงการคุณภาพ ใส่ใจทุกรายละเอียด
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default AboutSection;
