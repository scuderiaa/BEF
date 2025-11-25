'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import logo from '../public/logo.png';
import Image from 'next/image';
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active,setActive]=useState(false);
  const navItems = [
    { label: 'Accueil', href: '/' },
    { label: 'À propos de Nous', href: '/federation' },
    { label: 'Compétitions', href: '/competitions' },
    // { label: 'Événements', href: '/events' },
    // { label: 'Adhésion', href: '/membership' },
    { label: 'Contact', href: '/contact' },
  ];
  const pathname = usePathname();
  const isActive= (href:string)=>{
    if(href=== '/') return pathname === '/';
    return pathname.startsWith(href);
  }
  return (
    <nav className="fixed top-0 w-full z-50 bg-linear-to-b from-[#0f0f1e] via-[#0f0f1e] to-transparent mt-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-1">
            <div className="w-16 h-16  items-center justify-center">
              <span className=""><Image src={logo} alt="BEF Logo" width={60} height={60} /></span>
            </div>
            <span className="hidden sm:inline text-white font-bold text-2xl">BEF</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 text-md font-medium text-gray-300 hover:text-white transition-colors relative group ${isActive(item.href)?'text-white':'text-gray-300 hover:text-white'}`}
              >
                {item.label}
                <span className={`absolute bottom-0 left-0 w-0 h-0.5 bg-linear-to-r from-[#ff006e] to-[#00d9ff] group-hover:w-full transition-all duration-300  ${isActive(item.href) ? 'w-full' : 'w-0 group-hover:w-full'} `} />
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="/membership"
              className="px-6 py-2 bg-linear-to-r from-[#ff006e] to-[#00d9ff] text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-[#ff006e]/50 transition-all duration-300"
            >
              Rejoindre
            </Link>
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
