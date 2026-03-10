import React, { useState, useEffect } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar, 
  Clock, 
  MessageSquare, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight,
  Activity,
  Bot,
  User,
  Send
} from 'lucide-react';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const totalSlides = 5;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === totalSlides - 1 ? prev : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? prev : prev - 1));
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Slide Components
  const Slide1 = () => (
    <div className="flex flex-col h-full justify-center items-center text-center px-8 animate-in fade-in zoom-in duration-500">
      <div className="w-20 h-20 bg-[#0C1F3A]/10 rounded-2xl flex items-center justify-center mb-8 shadow-sm text-[#0C1F3A]">
        <Activity size={40} strokeWidth={2.5} />
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
        Improving Patient <span className="text-[#F76707]">Appointment Capture</span>
      </h1>
      <p className="text-xl md:text-2xl text-slate-600 mb-16 max-w-2xl font-light">
        Helping clinics manage patient enquiries more efficiently.
      </p>
      
      <div className="mt-8 pt-8 border-t border-slate-200 w-full max-w-md">
        <h3 className="text-lg font-bold text-slate-800">Sami</h3>
        <p className="text-[#0C1F3A] font-medium mb-2">Team Lead | ShiftDeploy</p>
        <p className="text-slate-500 flex items-center justify-center gap-2">
          <span>+44 7311 126710</span>
        </p>
      </div>
    </div>
  );

  const Slide2 = () => (
    <div className="flex flex-col h-full justify-center px-8 md:px-16 animate-in slide-in-from-right-8 duration-500">
      <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 bg-[#F76707]/10 text-[#F76707] rounded-full text-sm font-semibold w-fit">
        <AlertCircle size={16} /> Current Situation
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-10 pt-10">Typical Challenges Clinics Face</h2>
      
      <div className="space-y-6 mb-12">
        {[
          "Many patients search for appointments in the evening or on weekends",
          "Reception lines are often busy during working hours",
          "Appointment requests get mixed with general enquiries",
          "Patients may not receive instant confirmation"
        ].map((item, i) => (
          <div key={i} className="flex items-start gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <div className="mt-1 bg-[#F76707]/10 text-[#F76707] rounded-full p-1.5 shrink-0">
              <AlertCircle size={18} strokeWidth={2.5} />
            </div>
            <p className="text-lg text-slate-700">{item}</p>
          </div>
        ))}
      </div>

      <div className="bg-[#F76707]/10 border-l-4 border-[#F76707] p-6 rounded-r-xl">
        <p className="text-xl text-slate-900 font-medium flex items-center gap-3">
          <span className="font-bold text-[#F76707]">Result:</span> Some potential patients simply move to another clinic.
        </p>
      </div>
    </div>
  );

  const Slide3 = () => (
    <div className="flex flex-col h-full justify-center px-8 md:px-16 animate-in slide-in-from-right-8 duration-500">
      <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 bg-[#0C1F3A]/10 text-[#0C1F3A] rounded-full text-sm font-semibold w-fit mt-6">
        <Activity size={16} /> The Opportunity
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Improving the Patient Booking Experience</h2>
      
      <p className="text-xl text-slate-600 mb-10 leading-relaxed border-b border-slate-200 pb-8">
        Instead of relying only on calls or email enquiries, clinics can capture patient requests through a <strong className="text-[#F76707]">structured digital booking process</strong>.
      </p>

      <h3 className="text-xl font-semibold text-slate-800 mb-6">This allows clinics to:</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { text: "Capture enquiries even outside clinic hours", icon: Clock },
          { text: "Organise booking requests clearly", icon: Calendar },
          { text: "Reduce manual sorting of emails", icon: MessageSquare },
          { text: "Respond to patients faster", icon: ArrowRight }
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-4 bg-white shadow-sm border border-slate-200 p-5 rounded-xl hover:border-[#0C1F3A]/50 transition-colors">
            <div className="bg-[#0C1F3A]/10 text-[#0C1F3A] rounded-lg p-3 shrink-0">
              <item.icon size={24} />
            </div>
            <p className="text-lg text-slate-700 font-medium">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const Slide4 = () => (
    <div className="flex flex-col h-full justify-center px-8 md:px-16 animate-in slide-in-from-right-8 duration-500">
      <div className="flex flex-col md:flex-row gap-12 items-center h-full py-8">
        {/* Left Side: Text */}
        <div className="flex-1 w-full">
          <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 bg-[#0C1F3A]/10 text-[#0C1F3A] rounded-full text-sm font-semibold w-fit">
            <Bot size={16} /> Live Demo
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Digital Booking Receptionist</h2>
          
          <p className="text-lg text-slate-600 mb-8">
            The clinic receives a structured booking request instead of a general enquiry.
          </p>

          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-slate-800 mb-4">Patients can easily:</h3>
            {[
              "Describe their issue naturally",
              "Provide contact details securely",
              "Select preferred appointment time"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="text-[#F76707]" size={24} />
                <span className="text-lg text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Chatbot Mockup */}
        <div className="flex-1 w-full max-w-sm bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden flex flex-col h-[450px]">
          <div className="bg-[#0C1F3A] text-white p-4 flex items-center gap-3">
            <div className="bg-[#F76707] p-2 rounded-full">
              <Bot size={20} />
            </div>
            <div>
              <h3 className="font-semibold text-sm">ShiftDeploy Assistant</h3>
              <p className="text-xs text-slate-300">Online 24/7</p>
            </div>
          </div>
          
          <div className="flex-1 bg-slate-50 p-4 overflow-y-auto space-y-4 flex flex-col text-sm">
            <div className="flex gap-2">
              <div className="bg-slate-200 p-2 rounded-full h-8 w-8 flex items-center justify-center shrink-0">
                <Bot size={16} className="text-slate-600"/>
              </div>
              <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none shadow-sm text-slate-700">
                Hello! Welcome to our clinic. How can I help you today?
              </div>
            </div>
            
            <div className="flex gap-2 flex-row-reverse">
               <div className="bg-[#0C1F3A] text-white p-3 rounded-2xl rounded-tr-none shadow-sm">
                I've been having lower back pain and need to see a physio.
              </div>
            </div>

            <div className="flex gap-2">
              <div className="bg-slate-200 p-2 rounded-full h-8 w-8 flex items-center justify-center shrink-0">
                <Bot size={16} className="text-slate-600"/>
              </div>
              <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none shadow-sm text-slate-700">
                I can help with that. Are you a new or returning patient?
              </div>
            </div>
            
            <div className="flex gap-2 flex-row-reverse">
               <div className="bg-[#0C1F3A] text-white p-3 rounded-2xl rounded-tr-none shadow-sm">
                New patient.
              </div>
            </div>
            
            <div className="flex gap-2">
              <div className="bg-slate-200 p-2 rounded-full h-8 w-8 flex items-center justify-center shrink-0">
                <Bot size={16} className="text-slate-600"/>
              </div>
              <div className="bg-white border border-slate-200 p-3 rounded-2xl rounded-tl-none shadow-sm text-slate-700">
                Great. Let's get some basic details. What is your full name?
                <div className="mt-3 flex justify-center animate-pulse">
                  <span className="h-2 w-2 bg-slate-300 rounded-full mx-1"></span>
                  <span className="h-2 w-2 bg-slate-300 rounded-full mx-1 animation-delay-200"></span>
                  <span className="h-2 w-2 bg-slate-300 rounded-full mx-1 animation-delay-400"></span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
            <input type="text" placeholder="Type your message..." className="flex-1 bg-slate-100 rounded-full px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#0C1F3A]" disabled />
            <button className="bg-[#0C1F3A] text-white p-2 rounded-full hover:bg-[#0C1F3A]/90 transition-colors" disabled>
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const Slide5 = () => (
    <div className="flex flex-col h-full justify-center px-8 md:px-16 animate-in slide-in-from-right-8 duration-500">
      <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 bg-[#0C1F3A]/10 text-[#0C1F3A] rounded-full text-sm font-semibold w-fit">
        <Activity size={16} /> Value Proposition
      </div>
      <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-10 pt-10">What This Improves</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 mb-12">
        {[
          "Capture appointment enquiries 24/7",
          "Reduce workload for reception staff",
          "Organise patient requests automatically",
          "Improve response time for patients"
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors group">
            <div className="bg-[#0C1F3A]/10 text-[#0C1F3A] rounded-full p-2 group-hover:bg-[#0C1F3A] group-hover:text-white transition-colors shrink-0">
              <CheckCircle2 size={24} />
            </div>
            <p className="text-xl text-slate-700">{item}</p>
          </div>
        ))}
      </div>

      <div className="bg-[#0C1F3A] p-8 rounded-2xl shadow-lg text-white">
        <p className="text-2xl font-light leading-snug text-center">
          <span className="font-bold text-[#F76707]">Outcome:</span> More organised patient enquiries and smoother clinic operations.
        </p>
      </div>
    </div>
  );

  const slides = [Slide1, Slide2, Slide3, Slide4, Slide5];
  const CurrentSlideComponent = slides[currentSlide];

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 sm:p-8 font-sans">
      <div className="w-full max-w-5xl aspect-[16/9] min-h-[600px] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col relative">
        
        {/* Slide Content Area */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden relative">
          <CurrentSlideComponent />
        </div>

        {/* Footer / Controls */}
        <div className="h-20 border-t border-slate-100 bg-white/80 backdrop-blur-md flex items-center justify-between px-8 z-10 shrink-0">
          
          <button 
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-colors ${
              currentSlide === 0 
                ? 'text-slate-300 cursor-not-allowed' 
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <ChevronLeft size={20} />
            <span className="hidden sm:inline">Previous</span>
          </button>

          {/* Progress Indicators */}
          <div className="flex items-center gap-3">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  currentSlide === idx 
                    ? 'bg-[#F76707] w-8' 
                    : 'bg-slate-200 hover:bg-slate-400'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button 
            onClick={nextSlide}
            disabled={currentSlide === totalSlides - 1}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-colors ${
              currentSlide === totalSlides - 1 
                ? 'text-slate-300 cursor-not-allowed' 
                : 'text-[#0C1F3A] hover:bg-[#0C1F3A]/10'
            }`}
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight size={20} />
          </button>

        </div>
      </div>
      
      <p className="fixed bottom-4 text-slate-400 text-sm hidden sm:block">
        Use arrow keys to navigate
      </p>
    </div>
  );
}