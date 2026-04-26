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

  const handleSubmit = async () => {
    // TODO: Заменить на реальную API-руту (например, Resend)
    console.log("Form submitted:", formData);
    setIsSent(true);
  };

  return (
    <div className="pt-32 pb-32 px-6">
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
                <p className="hover:text-[#21d4ed] transition-colors text-white">hello@artipixel.de</p>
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

                <p className="text-[10px] text-white/40 leading-relaxed">
                  {t("Отправляя форму, вы соглашаетесь с обработкой ваших данных в соответствии с Политикой конфиденциальности.", "Durch das Absenden des Formulars erklären Sie sich mit der Verarbeitung Ihrer Daten gemäß unserer Datenschutzerklärung einverstanden.")}
                </p>

                <Button onClick={handleSubmit} variant="primary" className="w-full py-5 text-lg">
                  {t("Отправить", "Absenden")}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
