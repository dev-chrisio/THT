/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Trophy,
  Users,
  Gamepad2,
  Mail,
  Instagram,
  Twitter,
  Github,
  ChevronRight,
  Play,
  Menu,
  X,
  MessageSquare
} from 'lucide-react';

// Images derived from user request
const IMAGES = {
  logo: '/image1.png',
  members: [
    { id: 1, img: 'image2.jpg', name: 'THT John', rank: 'Sovereign' },
    { id: 2, img: 'image3.jpg', name: 'THT Jipang', rank: 'Vanguard' },
    { id: 3, img: 'image4.jpg', name: 'THT Jzz', rank: 'Sentinel' },
    { id: 4, img: 'image5.jpg', name: 'THT Lemonkei', rank: 'Strategist' },
    { id: 5, img: 'image6.jpg', name: 'THT Faster', rank: 'Elite' },
  ]
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<typeof IMAGES.members[0] | null>(null);

  const fadeIn = {
    initial: { opacity: 0, y: 30, scale: 0.95 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: { once: false, amount: 0.15 },
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  };

  return (
    <div className="min-h-screen selection:bg-brand selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0c]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3 group">
            <img src={IMAGES.logo} alt="THT Logo" className="h-14 w-auto group-hover:scale-110 transition-transform duration-300" />
            <div className="flex flex-col">
              <span className="text-2xl font-black italic tracking-tighter text-white leading-none">THT</span>
              <span className="text-[10px] text-brand font-black tracking-widest uppercase opacity-80">The High Table</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {['Home', 'About', 'Members', 'Highlights', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-gray-400 hover:text-brand transition-colors tracking-wide"
              >
                {item}
              </a>
            ))}
            <a
              href="https://discord.com/invite/PXKPUpaAGM"
              target="_blank"
              rel="noopener noreferrer"
              className="glow-btn bg-brand text-black px-6 py-2.5 rounded-full text-sm font-extrabold uppercase tracking-widest hover:scale-105 active:scale-95 transition-transform flex items-center justify-center"
            >
              Join Community
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-[#111114] border-b border-white/10 overflow-hidden"
            >
              <div className="p-6 flex flex-col gap-6">
                {['Home', 'About', 'Members', 'Highlights', 'Contact'].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-xl font-bold text-gray-300 active:text-brand"
                  >
                    {item}
                  </a>
                ))}
                <a
                  href="https://discord.com/invite/PXKPUpaAGM"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand text-black w-full py-4 rounded-xl font-black uppercase text-center block"
                >
                  Join Community
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-24 md:pt-48 md:pb-40 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-brand/15 blur-[130px] rounded-full opacity-25" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-600/5 blur-[120px] rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="inline-flex items-center gap-2 bg-brand/10 border border-brand/20 px-4 py-1.5 rounded-full text-brand text-xs font-bold uppercase tracking-[0.2em] mb-8"
              >
                <Trophy size={14} /> Top Alliance
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl md:text-7xl lg:text-8xl font-black italic tracking-tighter leading-[0.95] mb-8 uppercase"
              >
                WE ARE <span className="text-brand text-glow block lg:inline">THT</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="max-w-xl mx-auto lg:mx-0 text-gray-400 text-lg md:text-xl font-medium leading-relaxed mb-12"
              >
                The High Table is where legends gather. Join the most elite gaming community dedicated to mastery, victory, and brotherhood.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              >
                <a
                  href="https://discord.com/invite/PXKPUpaAGM"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glow-btn bg-brand text-black w-full sm:w-auto px-10 py-5 rounded-2xl font-black text-lg uppercase tracking-widest shadow-2xl shadow-brand/20 flex items-center justify-center gap-2"
                >
                  Ascend Now <ChevronRight size={20} />
                </a>
              </motion.div>

              {/* Community Social Proof / Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="mt-12 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              >
                {/* Overlapping Avatars */}
                <div className="flex -space-x-3">
                  {IMAGES.members.map((member) => (
                    <img
                      key={member.id}
                      src={member.img}
                      alt={member.name}
                      className="w-10 h-10 rounded-full border-2 border-[#0a0a0c] object-cover object-top"
                    />
                  ))}
                  <div className="w-10 h-10 rounded-full bg-brand/20 border-2 border-[#0a0a0c] flex items-center justify-center text-[10px] font-black text-brand tracking-tighter">
                    +100
                  </div>
                </div>

                {/* Stat Text */}
                <div className="text-center sm:text-left">
                  <p className="text-sm font-black text-white uppercase tracking-wider leading-none">100+ Members Already</p>
                  <p className="text-xs text-gray-500 font-bold uppercase mt-1">Actively competing & conquering together</p>
                </div>
              </motion.div>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3 }}
                className="relative w-full max-w-md aspect-square flex items-center justify-center"
              >
                {/* Glowing light effect behind the character */}
                <div className="absolute inset-0 bg-brand/20 rounded-full blur-[80px] animate-pulse pointer-events-none" />
                <div className="absolute inset-4 bg-blue-600/10 rounded-full blur-[60px] pointer-events-none" />

                {/* Animated Floating Character Container */}
                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative w-[80%] h-[80%] aspect-square z-10 flex items-center justify-center"
                >
                  {/* The circular glowing image container */}
                  <div className="w-full h-full rounded-full overflow-hidden border-4 border-brand shadow-[0_0_40px_rgba(0,168,204,0.6)] flex items-center justify-center bg-black/40 backdrop-blur-sm">
                    <img
                      src="/hero-image2.jpg"
                      alt="THT Champion"
                      className="w-full h-full object-cover object-center filter contrast-105 hover:scale-105 transition-transform duration-500 pointer-events-none"
                    />
                  </div>

                  {/* Outer decorative spinning borders outside the overflow-hidden container */}
                  <div className="absolute -inset-3 border border-brand/40 rounded-full pointer-events-none animate-[spin_40s_linear_infinite]" />
                  <div className="absolute -inset-6 border border-white/10 rounded-full pointer-events-none animate-[spin_60s_linear_infinite_reverse]" />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-[#08080a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...fadeIn}>
              <h2 className="text-4xl md:text-5xl font-black italic mb-6">THE PRINCIPLES OF <span className="text-brand italic uppercase">The High Table</span></h2>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                Founded on the pillars of excellence and collaboration, THT transcends the average clan. We provide a platform for top-tier competitors to showcase their talent, share highlights, and grow together.
              </p>

              <div className="space-y-6">
                {[
                  { icon: <Users className="text-brand" />, title: "United Players", desc: "A curated brotherhood of top-tier players." },
                  { icon: <Gamepad2 className="text-brand" />, title: "Pro Guidance", desc: "Regular guidance for improvement, and high-stakes games." },
                ].map((item, i) => (
                  <div key={i} className="glass-card p-6 flex gap-6 hover:translate-x-2 transition-transform">
                    <div className="p-4 bg-brand/10 rounded-xl h-fit">{item.icon}</div>
                    <div>
                      <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                      <p className="text-gray-500 font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              {...fadeIn}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative group overflow-hidden rounded-3xl"
            >
              <div className="absolute -inset-4 bg-brand/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <img
                src="/gp2.jpg"
                alt="THT Principles"
                className="w-full h-full object-cover aspect-video shadow-2xl border border-white/10 overflow-hidden hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Member Showcase */}
      <section id="members" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h2 {...fadeIn} className="text-4xl md:text-6xl font-black italic mb-4">TOP MEMBERS OF <span className="text-brand uppercase">THT</span></motion.h2>
            <motion.p {...fadeIn} transition={{ delay: 0.2 }} className="text-gray-500 font-medium tracking-wide uppercase">The legends leading the charge</motion.p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {IMAGES.members.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: false, amount: 0.1 }}
                className="group relative"
              >
                <div
                  onClick={() => setSelectedMember(member)}
                  className="glass-card overflow-hidden hover:border-brand/50 transition-colors aspect-[3/4] flex flex-col cursor-pointer hover:shadow-[0_0_20px_rgba(0,168,204,0.15)] transition-all duration-300"
                >
                  <div className="relative flex-1 overflow-hidden">
                    <img
                      src={member.img}
                      alt={member.name}
                      className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700 pointer-events-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="p-6 bg-[#111114]">
                    <p className="text-[10px] text-brand font-black uppercase tracking-[0.2em] mb-1">{member.rank}</p>
                    <h3 className="text-xl font-black tracking-tight leading-none">{member.name}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Game Highlights */}
      <section id="highlights" className="py-24 bg-[#08080a]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-black italic mb-2 tracking-tight">GAME <span className="text-brand italic uppercase">Highlights</span></h2>
              <p className="text-gray-500 font-medium">Breathtaking moments captured by the community</p>
            </div>
            <button className="text-brand border border-brand/30 hover:bg-brand/10 px-6 py-2 rounded-xl text-sm font-bold transition-colors">
              VIEW CLUTCH PLAYS
            </button>
          </div>

          <motion.div
            {...fadeIn}
            className="relative rounded-[40px] aspect-video bg-[#111114] border border-white/5 flex items-center justify-center group overflow-hidden"
          >
            {/* Background pattern for the blank state */}
            <div className="absolute inset-0 opacity-10 flex flex-wrap gap-4 p-8 overflow-hidden">
              {Array.from({ length: 48 }).map((_, i) => (
                <div key={i} className="w-12 h-1 bg-brand" />
              ))}
            </div>

            <div className="relative z-10 text-center">
              <div className="w-24 h-24 rounded-full bg-brand/10 border border-brand/20 flex items-center justify-center mb-6 mx-auto group-hover:scale-110 group-hover:bg-brand/20 transition-all duration-300">
                <Play className="text-brand ml-1" fill="currentColor" size={32} />
              </div>
              <p className="text-gray-500 font-mono font-bold uppercase tracking-widest">Awaiting Transmission...</p>
              <p className="text-sm text-gray-600 mt-2">Coming Soon to The High Table</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Join Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="glass-card p-12 md:p-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Trophy size={120} />
            </div>

            <h2 className="text-4xl md:text-6xl font-black italic mb-8 tracking-tighter uppercase leading-none">Ready to <span className="text-brand italic">take your seat?</span></h2>
            <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto font-medium">
              We are selectively accepting new members. Prove your worth, join our discord, and become part of the legacy.
            </p>

            <div className="flex justify-center">
              <a
                href="https://discord.com/invite/PXKPUpaAGM"
                target="_blank"
                rel="noopener noreferrer"
                className="glow-btn bg-brand text-black px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-lg flex items-center justify-center gap-3 hover:scale-105 active:scale-95 transition-transform"
              >
                <MessageSquare /> Join Discord Community
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-20 border-t border-white/5 bg-[#0a0a0c]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <img src={IMAGES.logo} alt="THT Logo" className="h-10 w-auto" />
                <span className="text-2xl font-black tracking-tighter">THT</span>
              </div>
              <p className="text-gray-500 max-w-sm font-medium leading-relaxed">
                The High Table (THT) is the premier community for elite gamers. We provide a space for players to connect, compete, and conquer.
              </p>
            </div>

            <div>
              <h4 className="text-white font-black uppercase text-sm mb-6 tracking-widest">Connect</h4>
              <nav className="flex flex-col gap-4">
                <a href="#" className="flex items-center gap-3 text-gray-500 hover:text-brand transition-colors font-bold"><Twitter size={20} /> Twitter / X</a>
                <a href="#" className="flex items-center gap-3 text-gray-500 hover:text-brand transition-colors font-bold"><Instagram size={20} /> Instagram</a>
                <a href="#" className="flex items-center gap-3 text-gray-500 hover:text-brand transition-colors font-bold"><Github size={20} /> Community Hub</a>
              </nav>
            </div>

            <div>
              <h4 className="text-white font-black uppercase text-sm mb-6 tracking-widest">Inquiries</h4>
              <div className="flex items-center gap-3 text-gray-400 font-mono font-bold text-sm">
                <Mail size={18} className="text-brand" />
                contact@thtgaming.com
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-gray-600 text-xs font-bold font-mono tracking-widest uppercase">
            <p>© 2026 THE HIGH TABLE. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-10">
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMember(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full bg-[#111114] border-2 border-brand rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(0,168,204,0.4)] cursor-default"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedMember(null)}
                className="absolute top-4 right-4 z-10 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full border border-white/10 hover:border-brand transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>

              {/* Full Image */}
              <div className="relative aspect-[3/4] bg-[#0a0a0c] overflow-hidden">
                <img
                  src={selectedMember.img}
                  alt={selectedMember.name}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Details */}
              <div className="p-6 bg-[#111114] border-t border-white/5">
                <p className="text-xs text-brand font-black uppercase tracking-[0.2em] mb-1">{selectedMember.rank}</p>
                <h3 className="text-2xl font-black tracking-tight text-white">{selectedMember.name}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
