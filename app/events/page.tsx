'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function EventsPage() {
  const upcomingEvents = [
    {
      id: 1,
      title: 'Championnat National EA FC',
      phase: 'Phase qualificative',
      date: 'Décembre 2025',
      location: 'Bujumbura',
      participants: '64 joueurs',
      prize: '500,000 FBU',
    },
    {
      id: 2,
      title: 'Ludo King League',
      phase: 'Saison en cours',
      date: 'Novembre - Janvier',
      location: 'En ligne',
      participants: '128 joueurs',
      prize: '300,000 FBU',
    },
    {
      id: 3,
      title: 'NBA2K Regional Series',
      phase: 'Qualifications',
      date: 'Janvier 2026',
      location: 'Bujumbura',
      participants: '32 équipes',
      prize: '1,000,000 FBU',
    },
    {
      id: 4,
      title: 'Gran Turismo Cup',
      phase: 'Saison 1',
      date: 'Février 2026',
      location: 'En ligne',
      participants: '48 pilotes',
      prize: '400,000 FBU',
    },
  ];

  return (
    <div className="w-full bg-[#0f0f1e]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#ff006e] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-[#00d9ff] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-white">Calendrier des </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff006e] to-[#00d9ff]">
              Événements
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Découvrez tous les événements et compétitions à venir organisés par la FESPOBU.
          </p>
        </motion.div>
      </section>

      {/* Events List */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 gap-6">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-xl p-8 hover:border-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-[#ff006e]/20"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Left Side */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-semibold px-3 py-1 bg-[#ff006e]/20 text-[#ff006e] rounded-full">
                        {event.phase}
                      </span>
                      <span className="text-xs font-semibold px-3 py-1 bg-[#00d9ff]/20 text-[#00d9ff] rounded-full">
                        {event.prize}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#ff006e] group-hover:to-[#00d9ff] transition-all duration-300">
                      {event.title}
                    </h3>

                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-gray-400">
                        <Calendar size={18} className="text-[#00d9ff]" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-400">
                        <MapPin size={18} className="text-[#ff006e]" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-400">
                        <Users size={18} className="text-[#ffd60a]" />
                        <span>{event.participants}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Side - CTA */}
                  <div className="flex flex-col justify-between">
                    <div className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-lg p-6">
                      <p className="text-gray-400 text-sm mb-4">
                        Prêt à participer? Inscrivez-vous maintenant pour cette compétition passionnante.
                      </p>
                      <Link
                        href="#"
                        className="inline-flex items-center gap-2 text-[#00d9ff] hover:text-[#ff006e] transition-colors duration-300 font-semibold"
                      >
                        S'inscrire maintenant
                        <ArrowRight size={18} />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Info */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-white/5 to-transparent">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-xl p-8"
          >
            <h2 className="text-3xl font-bold text-white mb-6">Comment s'inscrire?</h2>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gradient-to-r from-[#ff006e] to-[#00d9ff]">
                    <span className="text-white font-bold">1</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Créer un compte</h3>
                  <p className="text-gray-400">
                    Inscrivez-vous sur notre plateforme avec vos informations personnelles.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gradient-to-r from-[#00d9ff] to-[#ffd60a]">
                    <span className="text-white font-bold">2</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Obtenir une licence</h3>
                  <p className="text-gray-400">
                    Demandez votre licence annuelle auprès de la FESPOBU via votre club affilié.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gradient-to-r from-[#ffd60a] to-[#ff006e]">
                    <span className="text-white font-bold">3</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">S'inscrire à un événement</h3>
                  <p className="text-gray-400">
                    Sélectionnez l'événement auquel vous souhaitez participer et complétez le formulaire.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gradient-to-r from-[#ff006e] to-[#00d9ff]">
                    <span className="text-white font-bold">4</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Participer et briller</h3>
                  <p className="text-gray-400">
                    Rejoignez la compétition et montrez vos talents sur la scène nationale!
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/10">
              <p className="text-gray-400 mb-4">Des questions sur l'inscription?</p>
              <a
                href="mailto:burundiesportsfederation@protonmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#ff006e] to-[#00d9ff] text-white rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#ff006e]/50 transition-all duration-300"
              >
                Nous contacter
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
