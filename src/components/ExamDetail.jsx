import React from 'react';
import { Accordion, AccordionTab } from 'primereact/accordion';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';

const ExamDetail = ({ exam, onBack }) => {
  if (!exam) return null;

  return (
    <div className="animate-fade-in-up">
      {/* Breadcrumb / Back Navigation */}
      <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
        <span className="cursor-pointer hover:text-indigo-600" onClick={onBack}>முகப்பு</span>
        <i className="pi pi-angle-right text-xs"></i>
        <span className="font-medium text-gray-800">{exam.id.toUpperCase()}</span>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-8">
        {/* Detail Header */}
        <div className="bg-gradient-to-r from-gray-50 to-white px-8 py-10 border-b border-gray-100 relative">
           <div className="absolute top-0 right-0 p-10 opacity-5">
             <i className="pi pi-book text-9xl"></i>
           </div>
           
           <div className="relative z-10 max-w-3xl">
              <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold tracking-wide mb-4">
                OFFICIAL EXAM GUIDE
              </span>
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
                {exam.title}
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed max-w-2xl">
                {exam.description}
              </p>
           </div>
        </div>

        {/* Content Tabs */}
        <div className="p-2 md:p-8 bg-white min-h-[400px]">
          <Accordion multiple activeIndex={[0]} className="custom-accordion">
            
            {/* 1. Exam Structure */}
            <AccordionTab 
              header={
                <div className="flex items-center gap-3 py-2">
                  <i className="pi pi-sitemap text-indigo-500 text-xl bg-indigo-50 p-2 rounded-lg"></i>
                  <span className="text-lg font-semibold text-gray-800">தேர்வு அமைப்பு (Exam Structure)</span>
                </div>
              }
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-2">
                {exam.sections.structure.content.map((item, index) => (
                  <div key={index} className="bg-gray-50 rounded-xl p-5 border border-gray-100 hover:border-indigo-200 transition-colors">
                    <h4 className="font-bold text-gray-900 mb-2 border-b border-gray-200 pb-2 inline-block">
                      {item.label}
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed mt-2">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </AccordionTab>

            {/* 2. Study Notes */}
            <AccordionTab header={
               <div className="flex items-center gap-3 py-2">
                 <i className="pi pi-file-edit text-emerald-500 text-xl bg-emerald-50 p-2 rounded-lg"></i>
                 <span className="text-lg font-semibold text-gray-800">பாடக் குறிப்புகள் (Study Notes)</span>
               </div>
            }>
               <div className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-100">
                  <h4 className="font-bold text-emerald-800 mb-4 flex items-center gap-2">
                    <i className="pi pi-check-circle"></i>
                    {exam.sections.notes.title} Included:
                  </h4>
                  <ul className="grid grid-cols-1 gap-3">
                    {exam.sections.notes.points.map((point, index) => (
                      <li key={index} className="flex items-start gap-3 bg-white p-3 rounded-lg shadow-sm border border-emerald-50">
                        <span className="w-2 h-2 mt-2 bg-emerald-400 rounded-full flex-shrink-0"></span>
                        <span className="text-gray-700 font-medium">{point}</span>
                      </li>
                    ))}
                  </ul>
               </div>
            </AccordionTab>

            {/* 3. Online Classes */}
            <AccordionTab header={
               <div className="flex items-center gap-3 py-2">
                 <i className="pi pi-whatsapp text-green-500 text-xl bg-green-50 p-2 rounded-lg"></i>
                 <span className="text-lg font-semibold text-gray-800">இணையவழி வகுப்புகள் (Online Classes)</span>
               </div>
            }>
              <div className="flex flex-col md:flex-row items-center justify-between gap-8 p-4 bg-gradient-to-br from-green-50 to-white rounded-xl border border-green-100">
                 <div className="flex-1 space-y-4">
                    <h4 className="text-xl font-bold text-gray-800">Join our WhatsApp Community</h4>
                    <p className="text-gray-600">தினசரி தேர்வுகள், சந்தேகம் தீர்த்தல் மற்றும் நேரடி வழிகாட்டுதல்களைப் பெற இன்றே இணையுங்கள்.</p>
                    
                    <ul className="space-y-2">
                      {exam.sections.classes.details.map((detail, index) => (
                         <li key={index} className="flex items-center gap-2 text-sm text-gray-700">
                           <i className="pi pi-check text-green-500"></i> {detail}
                         </li>
                      ))}
                    </ul>
                 </div>
                 <div className="flex-shrink-0 mt-4 md:mt-0">
                    <button className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-3 rounded-full font-bold shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5">
                      <i className="pi pi-whatsapp text-xl"></i>
                      <span>இக்குழுவில் இணைய</span>
                    </button>
                 </div>
              </div>
            </AccordionTab>

            {/* 4. Videos */}
            <AccordionTab header={
               <div className="flex items-center gap-3 py-2">
                 <i className="pi pi-youtube text-red-500 text-xl bg-red-50 p-2 rounded-lg"></i>
                 <span className="text-lg font-semibold text-gray-800">காணொலிகள் (Videos)</span>
               </div>
            }>
               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-2">
                 {exam.sections.videos.items.map((video, index) => (
                   <div key={index} className="group cursor-pointer">
                     <div className="relative aspect-video bg-gray-900 rounded-xl overflow-hidden shadow-md group-hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-1">
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10 transition-colors">
                           <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                              <i className="pi pi-play text-red-600 text-xl ml-1"></i>
                           </div>
                        </div>
                     </div>
                     <h5 className="mt-3 font-semibold text-gray-800 text-sm group-hover:text-red-600 transition-colors line-clamp-2">
                        {video}
                     </h5>
                     <p className="text-xs text-gray-500 mt-1">10 min • Lecture</p>
                   </div>
                 ))}
               </div>
            </AccordionTab>

          </Accordion>
        </div>
      </div>
    </div>
  );
};

export default ExamDetail;
