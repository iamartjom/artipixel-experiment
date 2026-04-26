'use client';

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { MonitorSmartphone, Zap, ShoppingCart, Layout, Code, Search } from "lucide-react";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/components/providers/LanguageProvider";

const getIcon = (idx: number) => {
  const icons = [MonitorSmartphone, Zap, ShoppingCart, Layout, Code, Search];
  return icons[idx % icons.length];
};

export default function ServiceCard({ service, idx }: { service: any; idx: number }) {
  const { t, language } = useLanguage();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Icon = getIcon(idx);
  
  const title = language === 'RU' ? service.title : (service.titleDe || service.title);
  const description = language === 'RU' ? service.description : (service.descriptionDe || service.description);
  const includes = language === 'RU' ? service.includes : (service.includesDe || service.includes);

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group relative p-8 md:p-10 rounded-[2rem] overflow-hidden flex flex-col h-full bg-[#0a0f18] border border-white/5 hover:border-[#21d4ed]/50 transition-colors duration-500 shadow-2xl"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#21d4ed]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Subtle hover glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#21d4ed]/0 group-hover:bg-[#21d4ed]/10 blur-3xl rounded-full transition-colors duration-700 pointer-events-none" />

      <div 
        style={{ transform: "translateZ(40px)" }}
        className="w-16 h-16 rounded-2xl bg-[#121a28] border border-white/10 flex items-center justify-center text-[#21d4ed] mb-10 shadow-lg group-hover:shadow-[#21d4ed]/20 transition-all duration-500 relative z-10"
      >
        <Icon size={32} strokeWidth={1.5} />
      </div>
      
      <h3 
        style={{ transform: "translateZ(50px)" }}
        className="text-2xl md:text-3xl font-bold mb-6 text-white tracking-tight relative z-10"
      >
        {title}
      </h3>
      
      <p 
        style={{ transform: "translateZ(30px)" }}
        className="text-white/60 text-lg leading-relaxed mb-8 flex-grow relative z-10"
      >
        {description}
      </p>

      {includes && includes.length > 0 && (
        <div 
          style={{ transform: "translateZ(40px)" }}
          className="space-y-4 mb-12 relative z-10"
        >
          {includes.map((feature: string, i: number) => (
            <div key={i} className="flex items-center text-sm font-medium text-white/80">
              <div className="w-1.5 h-1.5 rounded-full bg-[#21d4ed] mr-4 shadow-[0_0_10px_rgba(33,212,237,0.8)] shrink-0"></div>
              {feature}
            </div>
          ))}
        </div>
      )}
      
      <div 
        style={{ transform: "translateZ(30px)" }}
        className="mt-auto relative z-10"
      >
        <Button
          href="/kontakt"
          className="w-full bg-white text-black hover:bg-[#21d4ed] hover:text-white py-4 rounded-full"
        >
          {t("Обсудить проект", "Projekt anfragen")}
        </Button>
      </div>
    </motion.div>
  );
}
