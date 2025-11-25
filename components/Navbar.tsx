'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Menu, X, Home,Building2,Trophy,Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import logo from '../public/logo.png';
import Image from 'next/image';
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active,setActive]=useState(false);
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
    <nav className="fixed top-0 w-full z-50 bg-linear-to-b from-[#0f0f1e] via-[#0f0f1e] to-transparent mt-3">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex  items-center justify-center h-16">

          {/* Desktop Menu */}
          <div className="bg-linear-to-r from-white/5 via-white/10 to-white/5 border border-white/20 backdrop-blur-md flex justify-center items-center rounded-full mt-5 px-1 py-1 gap-1 shadow-lg shadow-white/10">
            {navItems.map((item, index) =>(
              <Link
                key={item.href}
                href={item.href}
                className="group relative"
              >
               <div className={`border border-white/30 hover:from-white/30 hover:to-white/10 hover:border-white/50 hover:shadow-lg hover:shadow-orange-500/20 transition-all p-4 fill-transparent bg-linear-to-br from-amber-400 to-blue-400 bg-clip-text rounded-md flex justify-center items-center ${
                  index === 0 ? 'rounded-l-full' : ''
                } ${
                  index === navItems.length - 1 ? 'rounded-r-full' : ''
                }`} >
                <span className="size-8 flex items-center justify-center">{item.icon}</span>
               </div>
               
               <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 bg-white/20 border border-white/30 backdrop-blur-md px-3 py-1 rounded-lg text-xs  whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                 {item.label}
               </div>
              </Link>
 ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden pb-4 space-y-2"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-3 py-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/membership"
              className="block px-3 py-2 bg-linear-to-r from-[#ff006e] to-[#00d9ff] text-white rounded-lg font-semibold text-center"
              onClick={() => setIsOpen(false)}
            >
              Rejoindre
            </Link>
          </motion.div>
        )}
      </div>
    </nav>
  );
}
