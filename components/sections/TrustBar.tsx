'use client';

import { motion } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function TrustBar() {
  const { t } = useLanguage();
  const logos = [
    "/2zZgiox6iCyISTJvfYxQ7A5oU.avif",
    "/7oBHcVIupayUJJZRgKVJ2HzPE.avif",
    "/KnBBYtAbONma4uVhUFBBwz3iHgo.avif",
    "/M44zRbL2B97HPgPW5eVWerLULTo.avif",
    "/NXaUypRbYpJ29fvatNOUoysS18.png"
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted mb-12 text-center font-body">
          {t("Доверие клиентов", "Kundenvertrauen")}
        </p>
        
        <div className="w-full relative overflow-hidden flex [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
          <motion.div 
            className="flex items-center gap-10 whitespace-nowrap"
            animate={{
              x: ["0%", "-50%"]
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 60,
                ease: "linear",
              },
            }}
          >
            {[...logos, ...logos].map((logo, index) => (
              <div key={index} className="relative h-32 md:h-[200px] w-64 md:w-[400px] flex-shrink-0">
                <Image
                  src={logo}
                  alt={`Client Logo ${index}`}
                  fill
                  sizes="(max-width: 768px) 250px, 400px"
                  style={{ filter: "var(--logo-filter)" }}
                  className="object-contain opacity-70 hover:opacity-100 transition-all"
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
