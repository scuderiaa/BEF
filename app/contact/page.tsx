'use client';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="w-full bg-[#0f0f1e] tracking-wide">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#5706ec] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-[#8b9add] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-white">Nous </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#652bd1] to-[#5869b9]">
              Contacter
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Vous avez des questions? Nous sommes là pour vous aider. Contactez-nous dès maintenant.
          </p>
        </motion.div>
      </section>

      {/* Contact Info */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {/* Email */}
            <motion.a
              href="mailto:burundiesportsfederation@protonmail.com"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="group bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-xl p-8 hover:border-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-[#ff006e]/20"
            >
              <Mail className="w-12 h-12 text-[#ff006e] mb-4 group-hover:text-[#00d9ff] transition-colors" />
              <h3 className="text-xl font-bold text-white mb-2">Email</h3>
              <p className="text-gray-400 break-all">burundiesportsfederation@protonmail.com</p>
            </motion.a>

            {/* Phone */}
            <motion.a
              href="tel:+25765187595"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="group bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-xl p-8 hover:border-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-[#ff006e]/20"
            >
              <Phone className="w-12 h-12 text-[#00d9ff] mb-4 group-hover:text-[#ff006e] transition-colors" />
              <h3 className="text-xl font-bold text-white mb-2">Téléphone</h3>
              <p className="text-gray-400">+257 65 18 75 95</p>
            </motion.a>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="group bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-xl p-8 hover:border-white/20 transition-all duration-300 hover:shadow-xl hover:shadow-[#ff006e]/20"
            >
              <MapPin className="w-12 h-12 text-[#ffd60a] mb-4 group-hover:text-[#ff006e] transition-colors" />
              <h3 className="text-xl font-bold text-white mb-2">Localisation</h3>
              <p className="text-gray-400">Bujumbura, Burundi</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-white/5 to-transparent">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-xl p-8"
          >
            <h2 className="text-3xl font-bold text-white mb-6">Formulaire de Contact</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-white mb-2">Nom</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#ff006e] transition-colors"
                  placeholder="Votre nom"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-white mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#ff006e] transition-colors"
                  placeholder="votre@email.com"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="block text-sm font-semibold text-white mb-2">Sujet</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#ff006e] transition-colors"
                  placeholder="Sujet de votre message"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-white mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#ff006e] transition-colors resize-none"
                  placeholder="Votre message..."
                />
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full px-6 py-4 bg-gradient-to-r ] from-[#652bd1] to-[#5869b9] text-white rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#ff006e]/50 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Envoyer le message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
