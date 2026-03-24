import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Instagram, Youtube, Trophy, Activity, MapPin } from 'lucide-react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div className="min-h-screen bg-[#050505] text-[#F4F4F5] selection:bg-[#E31837] selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-6 mix-blend-difference">
        <div className="font-['Anton'] text-2xl tracking-wider">LDH.53</div>
        <div className="flex gap-6 text-sm font-semibold tracking-widest uppercase">
          <a href="#profile" className="hover:text-[#E31837] transition-colors">Profile</a>
          <a href="#career" className="hover:text-[#E31837] transition-colors">Career</a>
          <a href="#stats" className="hover:text-[#E31837] transition-colors">Stats</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-center overflow-hidden px-6 lg:px-12">
        <motion.div 
          style={{ y, opacity }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/50 to-[#050505] z-10" />
          <img 
            src="https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=2070&auto=format&fit=crop" 
            alt="Golden Gate Bridge" 
            className="w-full h-full object-cover opacity-40 grayscale"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="relative z-10 mt-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="font-mono text-[#E31837] mb-4 tracking-[0.2em] text-sm md:text-base">
              미림마이스터고등학교의 전설
            </p>
            <h1 className="title-text text-white">
              LEE DAE<br />HYUNG
            </h1>
            <div className="flex items-center gap-6 mt-6">
              <div className="h-[2px] w-24 bg-[#E31837]" />
              <p className="font-['Anton'] text-3xl md:text-5xl tracking-wider text-white/50">
                SUPER AI
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="bg-[#E31837] py-4 overflow-hidden skew-container border-y border-white/10 my-12">
        <div className="marquee-track unskew-content">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 px-4">
              <span className="font-['Anton'] text-3xl md:text-5xl text-white tracking-wider">505 STOLEN BASES</span>
              <span className="text-black">✦</span>
              <span className="font-['Anton'] text-3xl md:text-5xl text-white tracking-wider">4X SB LEADER</span>
              <span className="text-black">✦</span>
              <span className="font-['Anton'] text-3xl md:text-5xl text-white tracking-wider">NO. 53</span>
              <span className="text-black">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* Profile Section */}
      <section id="profile" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative aspect-[3/4] group overflow-hidden rounded-sm"
          >
            <img 
              src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1000&auto=format&fit=crop" 
              alt="Athlete" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 border border-white/20 m-4 pointer-events-none" />
          </motion.div>

          <div className="flex flex-col justify-center">
            <h2 className="subtitle-text mb-12">THE<br/>PROFILE</h2>
            
            <div className="space-y-8">
              <div className="grid grid-cols-2 gap-8 border-b border-white/10 pb-8">
                <div>
                  <p className="font-mono text-xs text-white/50 mb-2 uppercase tracking-widest">Born</p>
                  <p className="text-xl font-light">July 19, 1983</p>
                </div>
                <div>
                  <p className="font-mono text-xs text-white/50 mb-2 uppercase tracking-widest">Physical</p>
                  <p className="text-xl font-light">184cm / 78kg</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-8 border-b border-white/10 pb-8">
                <div>
                  <p className="font-mono text-xs text-white/50 mb-2 uppercase tracking-widest">Position</p>
                  <p className="text-xl font-light">Center Fielder</p>
                </div>
                <div>
                  <p className="font-mono text-xs text-white/50 mb-2 uppercase tracking-widest">Bats / Throws</p>
                  <p className="text-xl font-light">Left / Left</p>
                </div>
              </div>

              <div className="pt-4">
                <p className="text-lg text-white/70 leading-relaxed font-light">
                  Known for his explosive speed and exceptional base-stealing ability, Lee Dae-hyung earned the nickname "Supersonic". He dominated the base paths in the KBO, leading the league in stolen bases for four consecutive years.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Career Timeline */}
      <section id="career" className="py-24 bg-[#111] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <h2 className="subtitle-text">CAREER<br/>JOURNEY</h2>
            <p className="font-mono text-sm text-white/50 tracking-widest uppercase pb-2">17 Seasons in KBO</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { years: "2003 - 2013", team: "LG Twins", desc: "The beginning of the Supersonic era. Led the league in stolen bases 4 times (2007-2010)." },
              { years: "2014", team: "KIA Tigers", desc: "A brief but impactful stint, hitting .323 and stealing 22 bases." },
              { years: "2015 - 2019", team: "KT Wiz", desc: "Veteran leadership for the expansion team. Reached 500 career stolen bases." }
            ].map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group relative p-8 border border-white/10 hover:border-[#E31837] transition-colors bg-[#050505]"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-[#E31837] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                <p className="font-mono text-[#E31837] mb-4">{item.years}</p>
                <h3 className="font-['Anton'] text-3xl tracking-wide mb-4">{item.team}</h3>
                <p className="text-white/60 font-light leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Highlights */}
      <section id="stats" className="py-32 px-6 lg:px-12 max-w-7xl mx-auto">
        <h2 className="subtitle-text text-center mb-20">THE NUMBERS</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center mb-6">
              <Activity className="w-8 h-8 text-[#E31837]" />
            </div>
            <p className="font-['Anton'] text-7xl mb-2">505</p>
            <p className="font-mono text-sm tracking-widest text-white/50 uppercase">Career Stolen Bases</p>
            <p className="text-xs text-[#E31837] mt-2">3rd All-Time KBO</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center"
          >
            <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center mb-6">
              <Trophy className="w-8 h-8 text-[#E31837]" />
            </div>
            <p className="font-['Anton'] text-7xl mb-2">4</p>
            <p className="font-mono text-sm tracking-widest text-white/50 uppercase">SB Titles</p>
            <p className="text-xs text-[#E31837] mt-2">Consecutive (2007-2010)</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-col items-center"
          >
            <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center mb-6">
              <MapPin className="w-8 h-8 text-[#E31837]" />
            </div>
            <p className="font-['Anton'] text-7xl mb-2">1,414</p>
            <p className="font-mono text-sm tracking-widest text-white/50 uppercase">Career Hits</p>
            <p className="text-xs text-[#E31837] mt-2">.278 Career AVG</p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 pt-20 pb-10 px-6 lg:px-12 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h2 className="font-['Anton'] text-4xl tracking-wider">LEE DAE HYUNG</h2>
            <p className="font-mono text-sm text-white/50 mt-2">© 2026 Supersonic Fan Page</p>
          </div>
          
          <div className="flex gap-6">
            <a href="https://www.instagram.com/supersonic53_/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://www.youtube.com/@supersonic53" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
