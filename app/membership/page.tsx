'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { CheckCircle, Users, Award, Zap } from 'lucide-react';
import Link from 'next/link';

export default function MembershipPage() {
  const membershipTypes = [
    {
      title: 'Joueur Licencié',
      description: 'Pour participer aux compétitions officielles',
      benefits: [
        'Accès aux compétitions officielles',
        'Reconnaissance fédérale',
        'Encadrement technique',
        'Accès aux équipes nationales',
        'Suivi anti-dopage',
      ],
      icon: Award,
    },
    {
      title: 'Club Affilié',
      description: 'Pour les associations et entreprises',
      benefits: [
        'Statut officiel de club',
        'Accès à tous les championnats',
        'Formation des joueurs',
        'Support administratif',
        'Participation aux ligues régionales',
      ],
      icon: Users,
    },
    {
      title: 'Arbitre/Coach/Manager',
      description: 'Pour les professionnels de l\'esport',
      benefits: [
        'Certification officielle',
        'Formation continue',
        'Opportunités d\'emploi',
        'Réseau professionnel',
        'Accès aux événements majeurs',
      ],
      icon: Zap,
    },
  ];

  const clubRequirements = [
    'Statuts du club + ROI interne',
    'Minimum 5 joueurs licenciables',
    'Liste du comité directeur',
    'Engagement à respecter la Charte d\'Éthique',
    'Paiement des frais d\'affiliation',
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
            <span className="text-white">Rejoignez la </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff006e] to-[#00d9ff]">
              FESPOBU
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Devenez membre et accédez à des opportunités exceptionnelles dans l'écosystème de l'esport burundais.
          </p>
        </motion.div>
      </section>

      {/* Membership Types */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-4"
          >
            <span className="text-white">Types d'</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff006e] to-[#00d9ff]">
              Adhésion
            </span>
          </motion.h2>
          <p className="text-center text-gray-400 mb-12">
            Choisissez le type d'adhésion qui vous convient
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {membershipTypes.map((type, index) => {
              const Icon = type.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-white/20 p-8 transition-all duration-300 hover:shadow-xl hover:shadow-[#ff006e]/20"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#ff006e]/10 to-[#00d9ff]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="relative z-10">
                    <Icon className="w-12 h-12 text-[#ff006e] mb-4 group-hover:text-[#00d9ff] transition-colors" />

                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#ff006e] group-hover:to-[#00d9ff] transition-all duration-300">
                      {type.title}
                    </h3>

                    <p className="text-gray-400 mb-6">{type.description}</p>

                    <ul className="space-y-3 mb-8">
                      {type.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle size={18} className="text-[#00d9ff] flex-shrink-0 mt-1" />
                          <span className="text-gray-300 text-sm">{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="#"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#ff006e] to-[#00d9ff] text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-[#ff006e]/50 transition-all duration-300"
                    >
                      S'inscrire
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Club Requirements */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-white/5 to-transparent">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-xl p-8"
          >
            <Users className="w-12 h-12 text-[#ffd60a] mb-4" />
            <h2 className="text-3xl font-bold text-white mb-6">Conditions d'Affiliation (Clubs)</h2>

            <div className="space-y-4 mb-8">
              {clubRequirements.map((requirement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4 p-4 bg-white/5 rounded-lg border border-white/10"
                >
                  <CheckCircle size={20} className="text-[#ff006e] flex-shrink-0 mt-1" />
                  <span className="text-gray-300">{requirement}</span>
                </motion.div>
              ))}
            </div>

            <div className="pt-8 border-t border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4">Avantages de l'Adhésion</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  'Accès aux compétitions officielles',
                  'Reconnaissance fédérale',
                  'Encadrement technique',
                  'Formation & certification',
                  'Accès aux équipes nationales',
                  'Suivi anti-dopage & anti-triche',
                  'Développement de carrière',
                  'Support administratif',
                ].map((advantage, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-[#00d9ff]" />
                    <span className="text-gray-300 text-sm">{advantage}</span>
                  </div>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Documents */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-4"
          >
            <span className="text-white">Documents & </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff006e] to-[#00d9ff]">
              Formulaires
            </span>
          </motion.h2>
          <p className="text-center text-gray-400 mb-12">
            Téléchargez tous les formulaires nécessaires pour votre adhésion
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              'Formulaire d\'affiliation club',
              'Licence joueur',
              'Certificat arbitre',
              'Certificat coach',
              'Templates de statut pour clubs',
              'ROI modèle',
            ].map((doc, index) => (
              <motion.a
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                href="#"
                className="group bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-lg p-6 hover:border-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-[#ff006e]/20"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#ff006e] group-hover:to-[#00d9ff] transition-all duration-300">
                    {doc}
                  </h3>
                  <svg className="w-5 h-5 text-[#00d9ff] group-hover:text-[#ff006e] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                </div>
              </motion.a>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="#"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#ff006e] to-[#00d9ff] text-white rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#ff006e]/50 transition-all duration-300"
            >
              Télécharger tous les formulaires
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-white/5 to-transparent">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Prêt à rejoindre la FESPOBU?
            </h2>
            <p className="text-gray-400 mb-8">
              Contactez-nous pour plus d'informations sur l'adhésion et les prochaines étapes.
            </p>
            <a
              href="mailto:burundiesportsfederation@protonmail.com"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#ff006e] to-[#00d9ff] text-white rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#ff006e]/50 transition-all duration-300"
            >
              Nous contacter
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
