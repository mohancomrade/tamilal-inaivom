import React from 'react';

// Helper to get an icon based on exam type (conceptual)
const getExamIcon = (id) => {
  switch (id) {
    case 'tnpsc': return { icon: 'pi pi-compass', color: 'text-indigo-600', bg: 'bg-indigo-50' };
    case 'tet': return { icon: 'pi pi-pencil', color: 'text-emerald-600', bg: 'bg-emerald-50' };
    case 'bt': return { icon: 'pi pi-book', color: 'text-blue-600', bg: 'bg-blue-50' };
    case 'pg': return { icon: 'pi pi-verified', color: 'text-purple-600', bg: 'bg-purple-50' };
    case 'net-set': return { icon: 'pi pi-globe', color: 'text-orange-600', bg: 'bg-orange-50' };
    default: return { icon: 'pi pi-star', color: 'text-gray-600', bg: 'bg-gray-50' };
  }
};

const ExamCard = ({ exam, onReadMore }) => {
  const { icon, color, bg } = getExamIcon(exam.id);

  return (
    <div className="group bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col h-full transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:border-blue-100 relative overflow-hidden">
      
      {/* Hover Highlight Line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-transparent group-hover:bg-gradient-to-r group-hover:from-blue-500 group-hover:to-indigo-500 transition-colors duration-300"></div>

      {/* Header Section */}
      <div className="flex items-start gap-5 mb-5 mt-2">
        <div className={`w-14 h-14 ${bg} rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-300 shadow-sm`}>
          <i className={`${icon} ${color} text-2xl`}></i>
        </div>
        <div>
          <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-1 block">
            {exam.id.replace('-', ' / ')}
          </span>
          <h2 className="text-xl md:text-2xl font-bold text-gray-800 tracking-tight leading-tight group-hover:text-blue-700 transition-colors">
            {exam.title}
          </h2>
        </div>
      </div>

      {/* Description Body */}
      <div className="mb-8 flex-grow">
        <p className="text-slate-600 text-sm leading-relaxed mb-6">
          {exam.description}
        </p>
        
        {/* Key Features Pill */}
        <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-50 text-slate-600 text-xs font-medium rounded-md border border-slate-200">
               <i className="pi pi-book text-[10px] text-slate-400"></i>பாடக் குறிப்புகள்
            </span>
             <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-50 text-slate-600 text-xs font-medium rounded-md border border-slate-200">
               <i className="pi pi-play-circle text-[10px] text-slate-400"></i>காணொலிகள்
            </span>
        </div>
      </div>

      {/* Action Footer - Clickable Area */}
      <div 
        className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between group-hover:border-blue-50 transition-colors cursor-pointer"
        onClick={() => onReadMore(exam)}
      >
        <span className="text-blue-600 group-hover:text-blue-800 font-semibold text-sm transition-colors">
          மேலும் விபரங்கள்
        </span>
        <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
          <i className="pi pi-arrow-right text-xs"></i>
        </div>
      </div>
    </div>
  );
};

export default ExamCard;
