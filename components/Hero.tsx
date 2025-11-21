'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Shield } from 'lucide-react';
import TrueFocus from './animations/TrueFocus';
import DecryptText from './animations/DecryptText';
export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#ff006e] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-[#00d9ff] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-[#ffd60a] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-sm font-semibold text-transparent bg-clip-text bg-linear-to-r from-[#ff006e] to-[#00d9ff]">
            🎮 Bienvenue à BEF
          </span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-5xl font-bold mb-6 leading-tight"
        >
          <span className='font-press-start text-red-400 bg-clip-text bg-linear-to-r from-[#ff006e] to-[#00d9ff]'>
        <TrueFocus  
      sentence="Burundi Esports Federation"
      manualMode={false}
      blurAmount={4}
      borderColor="green"
      animationDuration={0.5}
      pauseBetweenAnimations={1}
/>
         
          </span>
        </motion.h1>

        <motion.div
          variants={itemVariants}
          className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-gray-300"
        >
          <DecryptText
            text="Unir, encadrer et élever les talents du gaming burundais. Découvrez les opportunités locales, régionales et internationales."
            animateOn="view"
            revealDirection="center"
            sequential={true}
            speed={30}
            className="text-gray-300"
            encryptedClassName="text-gray-500"
          />
        {/* <ShinyText 
  text="Unir, encadrer et élever les talents du gaming burundais. Découvrez les opportunités locales, régionales et internationales." 
  disabled={false} 
  speed={3} 
  className='text-red-100' 
/>    */}
        </motion.div>
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <Link
            href="/membership"
            className="px-8 py-4 bg-linear-to-r from-[#ff006e] to-[#00d9ff] text-white rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#ff006e]/50 transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            Devenir membre
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </Link>
          <Link
            href="/events"
            className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-lg font-semibold hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2"
          >
            S'inscrire à un événement
            <ArrowRight size={20} />
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-3 gap-4 md:gap-8 pt-8 border-t border-white/10"
        >
          <div>
            <div className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-[#ff006e] to-[#00d9ff]">
              10+
            </div>
            <p className="text-gray-400 text-sm md:text-base">Disciplines</p>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-[#00d9ff] to-[#ffd60a]">
              1000+
            </div>
            <p className="text-gray-400 text-sm md:text-base">Joueurs</p>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-[#ffd60a] to-[#ff006e]">
              50+
            </div>
            <p className="text-gray-400 text-sm md:text-base">Clubs</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-center justify-center">
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
