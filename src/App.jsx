import { useState } from 'react'
import Header from './components/Header'
import ExamCard from './components/ExamCard'
import ExamDetail from './components/ExamDetail'
import { examContent } from './data/examContent'

function App() {
  const [selectedExam, setSelectedExam] = useState(null);

  const handleReadMore = (exam) => {
    setSelectedExam(exam);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setSelectedExam(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header onHomeClick={handleBack} />
      
      {/* Hero Section - Visible only on Home */}
      {!selectedExam && (
        <section className="bg-gradient-to-br from-indigo-900 via-blue-900 to-slate-900 text-white py-16 md:py-24 relative overflow-hidden">
           {/* Abstract Circle Background */}
           <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
           <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

           <div className="container mx-auto px-6 relative z-10 text-center md:text-left">
              <div className="max-w-3xl">
                <span className="inline-block py-1 px-3 rounded-full bg-blue-800/50 border border-blue-700 text-blue-200 text-sm font-semibold tracking-wider mb-6">
                  TNPSC • TET • TRB • NET/SET
                </span>
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6">
                  வெற்றியின் <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">முதல் படி!</span>
                </h1>
                <p className="text-lg md:text-xl text-blue-100 leading-relaxed mb-8 max-w-2xl">
                  அரசுத் தேர்வுகள் மற்றும் ஆசிரியர் தகுதித் தேர்வுகளுக்கான முழுமையான வழிகாட்டி. 
                  துல்லியமான பாடக்குறிப்புகள், காணொலிகள் மற்றும் இணையவழி வகுப்புகள்.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                   <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold shadow-lg shadow-blue-900/50 transition-all transform hover:-translate-y-1">
                     இப்போதே தொடங்குங்கள்
                   </button>
                   <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg font-bold backdrop-blur-sm transition-all">
                     மேலும் அறிய
                   </button>
                </div>
              </div>
           </div>
        </section>
      )}
      
      <main className="container mx-auto px-6 py-12 flex-grow -mt-10 relative z-20">
        {selectedExam ? (
          <ExamDetail exam={selectedExam} onBack={handleBack} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {examContent.map((exam) => (
               <ExamCard key={exam.id} exam={exam} onReadMore={handleReadMore} />
             ))}
          </div>
        )}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 mt-auto">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0 text-center md:text-left">
              <h2 className="text-2xl font-bold text-white mb-2">தமிழால் இணைவோம்</h2>
              <p className="text-sm max-w-sm">
                கல்விப் பணியில் ஒரு சிறிய முயற்சி. மாணவர்களின் வெற்றிக்கான நம்பகமான தளம்.
              </p>
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">முகப்பு</a>
              <a href="#" className="hover:text-white transition-colors">எங்களை பற்றி</a>
              <a href="#" className="hover:text-white transition-colors">தொடர்புக்கு</a>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-xs">
            &copy; 2024 Tamilaal Inaivom. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
