import React, { useState, useEffect } from "react";
import axios from 'axios';
import Footer from "../components/home/Footer";
import Navbar from "../components/home/Navbar";

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const AboutSection = () => {
  const [pageContent, setPageContent] = useState({
    title: "Building Dreams",
    thTitle: "สร้างบ้านด้วยความเข้าใจ",
    subTitle: "สิทธิทองคำดี ก่อสร้าง",
    alias: "โอเสือกิม",
    description: "ด้วยประสบการณ์กว่า 50 ปี...",
    stats: [
      { label: "Years Experience", value: "50+" },
      { label: "Projects Done", value: "100+" },
      { label: "Services Warranty", value: "100%" },
    ],
  });
  const [portfolioItems, setPortfolioItems] = useState([
    { id: 1, title: 'ครัวโมเดิร์น', category: 'Interior', img: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=600' }
  ]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${API}/configs`);
        const configs = res.data.data;

        if (configs) {
          if (configs.about_content) {
            // Map config data to display structure
            const c = configs.about_content;
            setPageContent({
              title: c.title,
              thTitle: c.thTitle,
              subTitle: c.thTitle, // Reuse as subtitle
              alias: c.highlight,
              description: c.description,
              stats: [
                { label: "Years Experience", value: c.years },
                { label: "Projects Done", value: c.projects },
                { label: "Services Warranty", value: c.warranty },
              ]
            });
          }
          if (configs.about_gallery) {
            // Map gallery to portfolio structure
            setPortfolioItems(configs.about_gallery.map(g => ({
              id: g.id,
              title: g.title,
              category: 'Construction', // Default category if not saved
              img: g.url
            })));
          }
        }
      } catch (error) {
        console.error("Error fetching about data:", error);
      } finally {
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
        {/* --- Section 1: Clean Split Header --- */}
        <div className="bg-slate-50 relative overflow-hidden">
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

              {/* Right: Image */}
              <div className="md:w-1/2 z-10">
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800"
                    alt="Construction Hero"
                    className="rounded-2xl shadow-xl w-full object-cover h-[400px] md:h-[500px]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- Section 2: Gallery --- */}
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
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-blue-800 shadow-sm">
                      {item.category}
                    </div>
                  </div>

                  {/* Text Content */}
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h3>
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
