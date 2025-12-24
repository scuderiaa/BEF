"use client";

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Menu, X, Home, Building2, Trophy, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import GlassSurface from './animations/GlassSurface';
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navItems = [
    { label: 'Accueil', href: '/', icon:<Home/>},
    { label: 'À propos de Nous', href: '/federation', icon: <Building2/>},
    { label: 'Compétitions', href: '/competitions', icon: <Trophy/> },
    { label: 'Contact', href: '/contact', icon: <Mail/> },
  ];
  const pathname = usePathname();
  const isActive= (href:string)=>{
    if(href=== '/') return pathname === '/';
    return pathname.startsWith(href);
  }
  return (
    <nav className="fixed left-1/2 top-6 transform -translate-x-1/2 z-50">
        <div className="flex items-center gap-3 w-full">
      <GlassSurface width={760} height={72} borderRadius={9999} className="px-3 py-2">
          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item, index) => {
              const active = isActive(item.href);
              return (
                <Link key={item.href} href={item.href} aria-label={item.label} className="group">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    className={`relative flex items-center gap-3 px-5 py-2 text-sm font-semibold transition-all hover:cursor-pointer ${active ? ' text-white shadow-lg' : 'text-white/85 '} rounded-full whitespace-nowrap`} 
                  >
                    <span className="opacity-95 text-xl">{item.icon}</span>
                    <span className="hidden lg:inline-block whitespace-nowrap relative">
                      {item.label}
                      <span
                        className={`absolute left-0 right-0 -bottom-2 h-1 rounded-full origin-left transition-transform duration-300 transform ${
                          active
                            ? 'scale-x-100 bg-linear-to-r bg-white'

                            : 'scale-x-0 group-hover:scale-x-100 bg-white'
                        }`} />
                    </span>
                  </motion.button>
                </Link>
              );
            })}
          </div>

          {/* Mobile toggle */}
          <div className="md:hidden ml-2">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white p-2">
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
      </GlassSurface>
      <Link href='/inscription' className='hover:text-xl hover:scale-95 transition-all'>
      <GlassSurface width={200} height={72} borderRadius={9999} className="px-3 py-2 ">
       S'inscrire
        </GlassSurface>
        </Link>
        </div>
      

      {/* Mobile menu panel */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="md:hidden mt-2 flex flex-col items-center gap-2 bg-neutral-900/70 rounded-lg p-3 backdrop-blur"
        >
          {navItems.map(item => (
            <Link key={item.href} href={item.href} className="w-full" onClick={() => setIsOpen(false)}>
              <div className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-white/5 text-white">
                <span>{item.icon}</span>
                <span className="whitespace-nowrap">{item.label}</span>
              </div>
            </Link>
          ))}
        </motion.div>
      )}
    </nav>
  );
}
