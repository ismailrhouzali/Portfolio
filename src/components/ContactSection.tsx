import React, { useState } from 'react';
import { 
  Mail, 
  Copy, 
  Check, 
  MapPin, 
  Phone, 
  Send, 
  ArrowUpRight, 
  MessageSquare, 
  Sparkles, 
  Loader2 
} from 'lucide-react';
import { usePortfolioData } from '../context/usePortfolioData';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from './useToast';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { submitContactMessage } from '../services/contactService';

export const ContactSection: React.FC = () => {
  const { profile } = usePortfolioData();
  const { t, language } = useLanguage();
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    showToast(t.hero.copied);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !senderEmail.trim()) {
      showToast(language === 'fr' ? 'Veuillez saisir votre email et votre message.' : 'Please provide your email and a message.', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      await submitContactMessage({
        name: senderName.trim() || 'Visitor',
        email: senderEmail.trim(),
        subject: subject.trim() || (language === 'fr' ? 'Prise de contact portfolio' : 'Portfolio Inquiry'),
        message: message.trim(),
      });
      showToast(t.contact.successMessage);
      setSenderName('');
      setSenderEmail('');
      setSubject('');
      setMessage('');
    } catch {
      // Backend fallback to mailto
      const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
        subject || (language === 'fr' ? 'Opportunité IA & Data' : 'Inquiry regarding AI & Data roles')
      )}&body=${encodeURIComponent(`From: ${senderName} (${senderEmail})\n\n${message}`)}`;
      window.location.href = mailtoUrl;
      showToast(language === 'fr' ? 'Ouverture de votre messagerie...' : 'Opening mail client...');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-12 sm:py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/20 bg-blue-500/10 text-blue-500 dark:text-blue-400 text-xs font-mono font-medium mb-3">
              <Mail className="w-3.5 h-3.5" />
              <span>{t.contact.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              {t.contact.title}
            </h2>
          </div>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-mono max-w-md">
            {t.contact.subtitle}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-12 gap-5 sm:gap-6">
          
          {/* Quick Message Form (col-span-12 lg:col-span-7) */}
          <div className="col-span-12 lg:col-span-7 bento-card p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold pb-2 border-b border-slate-200 dark:border-white/10">
              <MessageSquare className="w-4 h-4" />
              <span>{language === 'fr' ? 'Transmettre un Message Direct' : 'Send a Direct Message'}</span>
            </div>

            <form onSubmit={handleSendMessage} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inquiry-name" className="block text-xs font-mono text-slate-700 dark:text-slate-300 mb-1.5 font-medium">
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Sarah Connor"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <label htmlFor="inquiry-email" className="block text-xs font-mono text-slate-700 dark:text-slate-300 mb-1.5 font-medium">
                    {t.contact.emailLabel} <span className="text-blue-600 dark:text-blue-400">*</span>
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="e.g. sarah@enterprise.ai"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inquiry-subject" className="block text-xs font-mono text-slate-700 dark:text-slate-300 mb-1.5 font-medium">
                  {t.contact.subjectLabel}
                </label>
                <input
                  id="inquiry-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={language === 'fr' ? 'e.g. Opportunité Ingénieur IA / Échange Technique' : 'e.g. AI Engineer Opportunity / Technical Discussion'}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-400"
                />
              </div>

              <div>
                <label htmlFor="inquiry-message" className="block text-xs font-mono text-slate-700 dark:text-slate-300 mb-1.5 font-medium">
                  {t.contact.messageLabel} <span className="text-blue-600 dark:text-blue-400">*</span>
                </label>
                <textarea
                  id="inquiry-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={language === 'fr' ? 'Bonjour Ismail, j’ai consulté votre portfolio et souhaiterais échanger...' : 'Hello Ismail, I came across your portfolio and would love to discuss...'}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-300 dark:border-white/10 text-slate-900 dark:text-slate-100 text-sm focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-400 resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-medium text-sm shadow-lg shadow-blue-600/25 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{t.contact.sending}</span>
                  </>
                ) : (
                  <>
                    <span>{t.contact.sendButton}</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Direct Channels Card (col-span-12 lg:col-span-5) */}
          <div className="col-span-12 lg:col-span-5 bento-card p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold pb-2 border-b border-slate-200 dark:border-white/10">
                <Sparkles className="w-4 h-4" />
                <span>{language === 'fr' ? 'Coordonnées & Réseaux' : 'Contact Channels'}</span>
              </div>

              {/* One-Click Copy Email Pill */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/10 space-y-2">
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">{t.contact.directEmailLabel}</div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm text-slate-900 dark:text-white font-medium truncate">
                    {profile.email}
                  </span>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-xl bg-blue-600/10 dark:bg-blue-600/20 hover:bg-blue-600/20 dark:hover:bg-blue-600/30 text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 transition-colors shrink-0 cursor-pointer"
                    title={t.hero.copyEmail}
                    aria-label="Copy email address"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-500 dark:text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Channel list */}
              <div className="space-y-2.5 text-xs font-mono">
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/15 hover:bg-slate-100 dark:hover:bg-white/[0.04] transition-all text-slate-800 dark:text-slate-200 group"
                >
                  <div className="flex items-center gap-2.5">
                    <LinkedinIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    <span>LinkedIn</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                </a>

                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/5 hover:border-slate-300 dark:hover:border-white/15 hover:bg-slate-100 dark:hover:bg-white/[0.04] transition-all text-slate-800 dark:text-slate-200 group"
                >
                  <div className="flex items-center gap-2.5">
                    <GithubIcon className="w-4 h-4 text-slate-700 dark:text-slate-300" />
                    <span>GitHub</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                </a>

                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/5 text-slate-600 dark:text-slate-400">
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-slate-400" />
                    <span>{profile.phone}</span>
                  </div>
                  <span className="text-[11px] text-slate-500 font-mono">Mobile</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/10 text-slate-600 dark:text-slate-400">
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span>{profile.location}</span>
                  </div>
                  <span className="text-[11px] text-slate-500 font-mono">{t.contact.locationLabel}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200/80 dark:border-white/5 text-center text-xs font-mono text-slate-500">
              {language === 'fr' ? 'Délai moyen de réponse : sous 24 heures' : 'Response time usually under 24 hours'}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
