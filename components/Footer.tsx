'use client';

import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-black/50 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          {/* Brand */}
          <div className=''>
            <div className="flex items-center space-x-1 mb-4">
                <span className=""><Image src="/logo.png" alt="FEB Logo" width={60} height={60} /></span>
              <span className="text-white font-bold text-lg">FEB</span>
            </div>
            <p className="text-gray-400 text-sm">
            Fédération d'Esports Burundaise
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/federation" className="text-gray-400 hover:text-white transition-colors">
                  La Fédération
                </Link>
              </li>
              <li>
                <Link href="/competitions" className="text-gray-400 hover:text-white transition-colors">
                  Compétitions
                </Link>
              </li>
              {/* <li>
                <Link href="/events" className="text-gray-400 hover:text-white transition-colors">
                  Événements
                </Link>
              </li> */}
            </ul>
          </div>

          {/* Resources */}
          {/* <div>
            <h3 className="text-white font-semibold mb-4">Ressources</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/membership" className="text-gray-400 hover:text-white transition-colors">
                  Adhésion
                </Link>
              </li>
              <li>
                <Link href="/phygital" className="text-gray-400 hover:text-white transition-colors">
                  Sports Phygitaux
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-gray-400 hover:text-white transition-colors">
                  Actualités
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div> */}

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-gray-400">
                <Mail size={16} />
                <a href="mailto:burundiesportsfederation@protonmail.com" className="hover:text-white transition-colors">
                  burundiesportsfederation@protonmail.com
                </a>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <Phone size={16} />
                <a href="tel:+25765187595" className="hover:text-white transition-colors">
                  +257 65 18 75 95
                </a>
              </li>
              <li className="flex items-center space-x-2 text-gray-400">
                <MapPin size={16} />
                <span>Bujumbura, Burundi</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 FEB- Fédération d'Esports Burundaise. Tous droits réservés.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                Politique de confidentialité
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white transition-colors text-sm">
                Conditions d'utilisation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
