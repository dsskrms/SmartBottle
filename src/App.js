import React, { useState } from 'react';
import myBottle from './xz/32oz_PRO_2_Navy_1_Hero_1.1000x1000.webp';

// Компонент карточки (вынесен отдельно для чистоты)
const FeatureCard = ({ title, desc, iconColor }) => (
  <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all duration-300">
    <div className={`w-12 h-12 ${iconColor} rounded-lg flex items-center justify-center mb-6`}>
      <div className="w-3 h-3 bg-white rounded-full animate-ping"></div>
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{desc}</p>
  </div>
);

function App() {
  const [ordered, setOrdered] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Подключаем Tailwind через CDN (для учебного проекта это самый надежный способ) */}
      <script src="https://cdn.tailwindcss.com"></script>

      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
        <div className="text-2xl font-black tracking-tighter text-blue-600">SMART BOTTLE</div>
        <div className="hidden md:flex space-x-8 text-sm font-semibold uppercase tracking-wider">
          <a href="#features" className="hover:text-blue-600 transition">Features</a>
          <a href="#research" className="hover:text-blue-600 transition">Research</a>
          <a href="#pricing" className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition shadow-lg shadow-blue-200">
            Pre-order
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="px-6 py-24 text-center">
        <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-blue-600 uppercase bg-blue-50 rounded-full">
          Revolutionary Hydration
        </span>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Drink Smart. <br />
          <span className="text-blue-600">Live Better.</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          The first intelligent ecosystem that monitors your hydration in real-time. 
          Designed for students, athletes, and professionals.
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-4">
          <button 
            onClick={() => setOrdered(true)}
            className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all shadow-xl"
          >
            {ordered ? "Added to Cart!" : "Get Yours - 8,990 KZT"}
          </button>
        </div>
      </header>

{/* Market Data Section */}
<section id="research" className="py-20 bg-white">
  <div className="max-w-6xl mx-auto px-6">
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="text-3xl font-bold mb-6">Backed by Market Research</h2>
        <p className="text-slate-600 mb-6 italic">
          "Our survey of 50 individuals in Almaty revealed a critical gap in daily wellness habits."
        </p>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold text-blue-600">70%</span>
            <span className="text-slate-500">Forget to drink water during work or study.</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold text-blue-600">82%</span>
            <span className="text-slate-500">Expressed immediate interest in LED reminders.</span>
          </div>
        </div>
      </div>

      {/* блок с картинкой */}
      <div className="relative flex justify-center items-center overflow-hidden rounded-3xl bg-slate-50 p-4">
         <img 
            src={myBottle} 
            alt="My SmartBottle" 
            className="max-w-full h-auto max-h-[500px] object-contain drop-shadow-2xl" 
         />
      </div>
    </div>
  </div>
</section>

      {/* Features */}
      <section id="features" className="px-6 py-24 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Innovative Features</h2>
          <p className="text-slate-500">Precision engineering meets minimalist design.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard 
            title="LED Glow Alert" 
            desc="Visual cues every hour ensure you stay at peak performance without checking your phone."
            iconColor="bg-blue-500"
          />
          <FeatureCard 
            title="Eco-Sustainable" 
            desc="BPA-free materials and 100% recyclable packaging. Good for you, better for the planet."
            iconColor="bg-emerald-500"
          />
          <FeatureCard 
            title="App Connectivity" 
            desc="Available in English, Kazakh, and Russian. Track your history and set custom goals."
            iconColor="bg-purple-500"
          />
        </div>
      </section>

      {/* Pricing / CTA */}
      <section id="pricing" className="px-6 py-24 bg-slate-900 text-white text-center">
        <h2 className="text-4xl font-bold mb-8">Ready to join the revolution?</h2>
        <div className="max-w-sm mx-auto bg-white text-slate-900 p-10 rounded-3xl shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-blue-600 text-white px-4 py-1 text-xs font-bold">STUDENT DEAL</div>
          <p className="text-slate-400 line-through text-sm">8,990 KZT</p>
          <p className="text-5xl font-black my-4">6,990 KZT</p>
          <p className="text-blue-600 font-bold mb-8 italic">Available on Kaspi.kz & Wildberries</p>
          <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg">
            Reserve Now
          </button>
        </div>
      </section>

      <footer className="py-12 border-t text-center text-slate-400 text-sm">
        <p>© 2026 SmartBottle Project by Yeskermes Dias. Prepared for IITU.</p>
      </footer>
    </div>
  );
}

export default App;