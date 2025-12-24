"use client";

import { useState } from 'react';
// import { supabase } from '@/lib/supabaseClient';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { NeonGradientCard } from '@/components/ui/neon-gradient-card';
export default function InscriptionPage() {
  const [owner, setOwner] = useState('');
  const [team, setTeam] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [contact, setContact] = useState('');

  const [affiliationFile, setAffiliationFile] = useState<File | null>(null);
  const [statutesFile, setStatutesFile] = useState<File | null>(null);
  const [membersFile, setMembersFile] = useState<File | null>(null);
  const [engagementFile, setEngagementFile] = useState<File | null>(null);
  const [paymentFile, setPaymentFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  // const uploadFile = async (file: File, folder = 'inscriptions') => {
  //   if (!file) return null;
  //   const filePath = `${folder}/${Date.now()}_${file.name.replace(/\s+/g, '_')}`;
  //   const { data, error } = await supabase.storage.from('inscriptions').upload(filePath, file, {
  //     cacheControl: '3600',
  //     upsert: false
  //   });
  //   if (error) throw error;
  //   const { data: publicData } = supabase.storage.from('inscriptions').getPublicUrl(filePath);
  //   return pub/>licData.publicUrl;
  // };

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setMessage(null);
  //   setLoading(true);
  //   try {
  //     // upload files in parallel
  //     const uploads = await Promise.all([
  //       affiliationFile ? uploadFile(affiliationFile) : Promise.resolve(null),
  //       statutesFile ? uploadFile(statutesFile) : Promise.resolve(null),
  //       membersFile ? uploadFile(membersFile) : Promise.resolve(null),
  //       engagementFile ? uploadFile(engagementFile) : Promise.resolve(null),
  //       paymentFile ? uploadFile(paymentFile) : Promise.resolve(null)
  //     ]);

  //     const [affiliation_url, statutes_url, members_url, engagement_url, payment_url] = uploads;

  //     const { error } = await supabase.from('inscriptions').insert([
  //       {
  //         owner_name: owner,
  //         team_name: team,
  //         affiliation_request_url: affiliation_url,
  //         statutes_url,
  //         members_list_url: members_url,
  //         email,
  //         address,
  //         contact,
  //         engagement_url,
  //         payment_proof_url: payment_url
  //       }
  //     ]);

  //     if (error) throw error;
  //     setMessage('Inscription envoyée — merci !');
  //     // reset form
  //     setOwner('');
  //     setTeam('');
  //     setEmail('');
  //     setAddress('');
  //     setContact('');
  //     setAffiliationFile(null);
  //     setStatutesFile(null);
  //     setMembersFile(null);
  //     setEngagementFile(null);
  //     setPaymentFile(null);
  //   } catch (err: any) {
  //     console.error(err);
  //     setMessage(err.message || 'Erreur lors de l\'envoi');
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  return (
    <div className="w-full bg-[#0f0f1e] tracking-wide text-white">
      <Navbar/>
      <div>
        {/* Instructions pour ou allez trouver les fichers templates */}
      </div>
      <div className="flex flex-col items-center py-12">
        <NeonGradientCard className='w-full max-w-3xl mt-20'>
          <form className="w-full tracking-widest bg-neutral-900/60 rounded-xl p-8 backdrop-blur">
        <h2 className="text-2xl font-bold text-white mb-6">Formulaire d'inscription d'une équipe</h2>

        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm text-white mb-1">Nom du propriétaire</label>
            <input value={owner} onChange={e=>setOwner(e.target.value)} required className="w-full p-2 rounded bg-neutral-800 text-white border border-white/10" />
          </div>
          <div>
            <label className="block text-sm text-white mb-1">Nom de l'équipe</label>
            <input value={team} onChange={e=>setTeam(e.target.value)} required className="w-full p-2 rounded bg-neutral-800 text-white border border-white/10" />
          </div>

          <div>
            <label className="block text-sm text-white mb-1">Email</label>
            <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required className="w-full p-2 rounded bg-neutral-800 text-white border border-white/10" />
          </div>
          <div>
            <label className="block text-sm text-white mb-1">Adresse</label>
            <input value={address} onChange={e=>setAddress(e.target.value)} className="w-full p-2 rounded bg-neutral-800 text-white border border-white/10" />
          </div>

          <div>
            <label className="block text-sm text-white mb-1">Contact (téléphone)</label>
            <input type="tel" value={contact} onChange={e=>setContact(e.target.value)} className="w-full p-2 rounded bg-neutral-800 text-white border border-white/10" />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4">
          {/* Affiliation request */}
          <div>
            <label className="block text-sm text-white mb-1">Demande d'affiliation (PDF)</label>
            <input
              id="affiliation-file"
              accept="application/pdf"
              onChange={e => setAffiliationFile(e.target.files?.[0] ?? null)}
              type="file"
              className="hidden"
            />
            <label
              htmlFor="affiliation-file"
              className="inline-flex items-center px-3 py-2 bg-linear-to-r from-[#652bd1] to-[#5869b9] text-white hover:scale-110 hover:text-sm transition-all rounded-full cursor-pointer text-sm"
            >
              Choisir un fichier
            </label>
            <span className="ml-3 text-sm text-white">{affiliationFile ? affiliationFile.name : 'Aucun fichier sélectionné'}</span>
          </div>

          {/* Statutes */}
          <div>
            <label className="block text-sm text-white mb-1">Exemplaire des statuts (PDF)</label>
            <input
              id="statutes-file"
              accept="application/pdf"
              onChange={e => setStatutesFile(e.target.files?.[0] ?? null)}
              type="file"
              className="hidden"
            />
            <label htmlFor="statutes-file" className="inline-flex items-center px-3 py-2 bg-linear-to-r from-[#652bd1] to-[#5869b9] text-white rounded-full hover:scale-110 hover:text-sm transition-all cursor-pointer text-sm">
              Choisir un fichier
            </label>
            <span className="ml-3 text-sm text-white">{statutesFile ? statutesFile.name : 'Aucun fichier sélectionné'}</span>
          </div>

          {/* Members list */}
          <div>
            <label className="block text-sm text-white mb-1">Liste des membres de l'organe (PDF)</label>
            <input
              id="members-file"
              accept="application/pdf"
              onChange={e => setMembersFile(e.target.files?.[0] ?? null)}
              type="file"
              className="hidden"
            />
            <label htmlFor="members-file" className="inline-flex items-center px-3 py-2 bg-linear-to-r from-[#652bd1] to-[#5869b9] text-white rounded-full hover:scale-110 hover:text-sm transition-all cursor-pointer text-sm">
              Choisir un fichier
            </label>
            <span className="ml-3 text-sm text-white">{membersFile ? membersFile.name : 'Aucun fichier sélectionné'}</span>
          </div>

          {/* Engagement */}
          <div>
            <label className="block text-sm text-white mb-1">Engagement écrit (PDF)</label>
            <input
              id="engagement-file"
              accept="application/pdf"
              onChange={e => setEngagementFile(e.target.files?.[0] ?? null)}
              type="file"
              className="hidden"
            />
            <label htmlFor="engagement-file" className="inline-flex items-center px-3 py-2 bg-linear-to-r from-[#652bd1] to-[#5869b9] text-white rounded-full cursor-pointer hover:scale-110 hover:text-sm transition-all text-sm">
              Choisir un fichier
            </label>
            <span className="ml-3 text-sm text-white">{engagementFile ? engagementFile.name : 'Aucun fichier sélectionné'}</span>
          </div>

          {/* Payment proof */}
          <div>
            <label className="block text-sm text-white mb-1">Preuve de paiement (PDF)</label>
            <input
              id="payment-file"
              accept="application/pdf"
              onChange={e => setPaymentFile(e.target.files?.[0] ?? null)}
              type="file"
              className="hidden"
            />
            <label htmlFor="payment-file" className="inline-flex items-center px-3 py-2 bg-linear-to-r from-[#652bd1] to-[#5869b9] text-white rounded-full hover:scale-105 hover:text-sm transition-all cursor-pointer text-sm">
              Choisir un fichier
            </label>
            <span className="ml-3 text-sm text-white">{paymentFile ? paymentFile.name : 'Aucun fichier sélectionné'}</span>
          </div>
        </div>

        <div className="mt-6 max-w-xl mx-auto hover:max-w-full transiton-all duration-200 flex items-center gap-4">
          <button disabled={loading} type="submit" className="w-full px-4 py-4 bg-linear-to-r from-[#652bd1] to-[#5869b9] hover:cursor-pointer text-white rounded-full font-semibold disabled:opacity-60">
            {loading ? 'Envoi...' : 'Envoyer l\'inscription'}
          </button>
          {message && <div className="text-sm text-white">{message}</div>}
        </div>
      </form>
      </NeonGradientCard>
      </div>
      <Footer/>
    </div>
  );
}