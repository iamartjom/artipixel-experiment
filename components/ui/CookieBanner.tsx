'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Shield, X } from 'lucide-react';

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already accepted
    const hasAccepted = localStorage.getItem('cookie-consent');
    if (!hasAccepted) {
      // Small delay for better UX
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-6 right-6 md:left-auto md:right-8 md:max-w-2xl z-[100] animate-in fade-in slide-in-from-bottom-10 duration-700">
      <div className="relative p-6 md:p-8 rounded-[2.5rem] bg-surface/80 backdrop-blur-2xl border border-border-custom shadow-2xl overflow-hidden group">
        {/* Subtle gradient light effect */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />
        
        <div className="relative flex flex-col md:flex-row gap-6 items-start">
          {/* Icon Section */}
          <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center">
            <Shield className="w-7 h-7 text-accent" />
          </div>

          {/* Content Section */}
          <div className="flex-grow space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold font-logo text-primary tracking-tight">Datenschutz-Hinweis</h3>
              <button 
                onClick={() => setIsVisible(false)}
                className="md:hidden p-2 text-muted hover:text-primary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-[15px] leading-relaxed text-muted">
              <p>
                Diese Website verwendet <span className="text-primary font-semibold">nur technisch notwendige Speicherungen</span> gemäß § 25 Abs. 2 Nr. 2 TDDDG (Telekommunikation-Digitale-Dienste-Datenschutz-Gesetz).
              </p>
              <p className="text-sm opacity-80">
                Wir speichern lediglich Ihre Entscheidung zu diesem Hinweis im LocalStorage Ihres Browsers. Es werden <span className="text-primary font-medium">keine Tracking-Cookies, Marketing-Cookies oder Analyse-Tools</span> eingesetzt. Ihre Privatsphäre ist uns wichtig.
              </p>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
              <button
                onClick={handleAccept}
                className="w-full sm:w-auto px-8 py-3 bg-primary text-surface font-bold rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-lg shadow-primary/20 font-logo"
              >
                Verstanden
              </button>
              <button
                onClick={() => setIsVisible(false)}
                className="w-full sm:w-auto px-8 py-3 bg-surface border border-border-custom text-primary font-bold rounded-2xl hover:bg-primary/5 transition-all duration-300 font-logo"
              >
                Schließen
              </button>
              <Link 
                href="/datenschutz" 
                className="text-sm text-muted hover:text-accent transition-colors underline underline-offset-4 decoration-muted/30"
              >
                Mehr erfahren in unserer Datenschutzerklärung
              </Link>
            </div>
          </div>

          {/* Desktop Close X */}
          <button 
            onClick={() => setIsVisible(false)}
            className="hidden md:block absolute top-0 right-0 p-2 text-muted hover:text-primary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
