'use client';

import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function ContactPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: t("Новый сайт", "Neue Website"),
    message: "",
  });

  const [isSent, setIsSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [agreedToPrivacy, setAgreedToPrivacy] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSent(true);
      } else {
        const errorData = await response.json();
        alert(t(`Ошибка: ${errorData.error}`, `Fehler: ${errorData.error}`));
      }
    } catch (error) {
      console.error("Submit error:", error);
      alert(t("Произошла ошибка. Проверьте соединение.", "Ein Fehler ist aufgetreten. Prüfen Sie Ihre Verbindung."));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="pt-48 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <SectionHeading
              overline={t("Контакт", "Kontakt")}
              title={t("Напишите мне", "Schreiben Sie mir")}
              subtitle={t("Расскажите о своём проекте — я отвечу в течение 24 часов.", "Erzählen Sie mir von Ihrem Projekt – ich antworte innerhalb von 24 Stunden.")}
            />

            <div className="space-y-12 mt-16 text-lg font-medium">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 mb-2">Email</p>
                <p className="hover:text-[#21d4ed] transition-colors text-white">info@artipixel.de</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 mb-2">{t("Локация", "Standort")}</p>
                <p className="text-white">{t("Берлин, Германия", "Berlin, Deutschland")}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 mb-2">{t("Соцсети", "Social Media")}</p>
                <div className="flex gap-6 mt-2">
                  <a href="#" className="text-white/60 hover:text-white transition-colors underline underline-offset-4 decoration-white/20 hover:decoration-white">Instagram</a>
                  <a href="#" className="text-white/60 hover:text-white transition-colors underline underline-offset-4 decoration-white/20 hover:decoration-white">LinkedIn</a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#0a0e16] border border-white/5 rounded-[3rem] p-8 md:p-12 relative overflow-hidden shadow-2xl">
            {/* Subtle glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#21d4ed]/5 blur-[100px] pointer-events-none" />
            
            {isSent ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-20 relative z-10">
                <div className="w-16 h-16 bg-[#21d4ed] rounded-full flex items-center justify-center text-[#04070d] font-black text-3xl italic shadow-[0_0_30px_rgba(33,212,237,0.3)]">✓</div>
                <h3 className="text-3xl font-bold text-white">{t("Отправлено!", "Gesendet!")}</h3>
                <p className="text-white/60">{t("Спасибо за ваше сообщение. Я свяжусь с вами в ближайшее время.", "Vielen Dank für Ihre Nachricht. Ich werde mich in Kürze bei Ihnen melden.")}</p>
                <button onClick={() => setIsSent(false)} className="text-[#21d4ed] font-bold hover:underline underline-offset-4">
                  {t("Отправить еще одно сообщение", "Weitere Nachricht senden")}
                </button>
              </div>
            ) : (
              <div className="space-y-8 relative z-10">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-1">{t("Имя", "Name")}</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-[#21d4ed] focus:bg-white/10 focus:outline-none transition-all text-white placeholder:text-white/20"
                    placeholder={t("Иван Иванов", "Max Mustermann")}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-1">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-[#21d4ed] focus:bg-white/10 focus:outline-none transition-all text-white placeholder:text-white/20"
                    placeholder="max@company.de"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-1">{t("Тема", "Betreff")}</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-[#21d4ed] focus:bg-white/10 focus:outline-none transition-all text-white appearance-none cursor-pointer"
                  >
                    <option value={t("Новый сайт", "Neue Website")} className="bg-[#0a0e16]">{t("Новый сайт", "Neue Website")}</option>
                    <option value={t("Логотип и стиль", "Logo & Branding")} className="bg-[#0a0e16]">{t("Логотип и стиль", "Logo & Branding")}</option>
                    <option value={t("Поддержка", "Support")} className="bg-[#0a0e16]">{t("Поддержка", "Support")}</option>
                    <option value={t("Другое", "Sonstiges")} className="bg-[#0a0e16]">{t("Другое", "Sonstiges")}</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 ml-1">{t("Сообщение", "Nachricht")}</label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-[#21d4ed] focus:bg-white/10 focus:outline-none transition-all text-white placeholder:text-white/20 resize-none"
                    placeholder={t("Расскажите о вашей задаче...", "Erzählen Sie mir von Ihrem Vorhaben...")}
                  />
                </div>

                <div className="flex items-start gap-3 group cursor-pointer" onClick={() => setAgreedToPrivacy(!agreedToPrivacy)}>
                  <div className={`mt-1 shrink-0 w-5 h-5 rounded border transition-all flex items-center justify-center ${agreedToPrivacy ? "bg-[#21d4ed] border-[#21d4ed]" : "bg-white/5 border-white/20 group-hover:border-white/40"}`}>
                    {agreedToPrivacy && <div className="w-2 h-2 bg-[#04070d] rounded-full" />}
                  </div>
                  <p className="text-[11px] text-white/40 leading-relaxed group-hover:text-white/60 transition-colors">
                    {t("Я согласен с обработкой данных в соответствии с", "Ich erkläre mich mit der Verarbeitung meiner Daten gemäß der")} <a href="/datenschutz" className="text-white/60 hover:text-[#21d4ed] underline underline-offset-2" onClick={(e) => e.stopPropagation()}>{t("Политикой конфиденциальности", "Datenschutzerklärung")}</a> {t("и даю согласие на связь со мной.", "einverstanden.")}
                  </p>
                </div>

                <Button 
                  onClick={handleSubmit} 
                  variant="primary" 
                  className={`w-full py-5 text-lg transition-all ${(!agreedToPrivacy || isLoading) ? "opacity-50 grayscale pointer-events-none" : "opacity-100"}`}
                >
                  {isLoading ? t("Отправка...", "Senden...") : t("Отправить", "Absenden")}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
