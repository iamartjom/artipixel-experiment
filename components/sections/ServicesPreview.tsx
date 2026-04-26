'use client';

import { useState, useEffect } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { client } from "@/lib/sanity";
import { getServicesQuery } from "@/lib/queries";

import ServiceCard from "@/components/ui/ServiceCard";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function ServicesPreview() {
  const [services, setServices] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    async function fetchServices() {
      try {
        const data = await client.fetch(getServicesQuery);
        setServices(data);
      } catch (error) {
        console.error("Error fetching services:", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchServices();
  }, []);

  return (
    <section className="py-32 px-6 max-w-7xl mx-auto relative z-10" style={{ perspective: "2000px" }}>
      <SectionHeading
        overline={t("Экспертиза", "Expertise")}
        title={t("Сайты, которые работают на вас", "Websites, die für Sie arbeiten")}
        subtitle={t("Я не просто рисую дизайн. Я создаю мощные цифровые инструменты, цель которых — рост вашей прибыли и узнаваемости.", "Ich erstelle nicht nur Design. Ich schaffe leistungsstarke digitale Werkzeuge, deren Ziel das Wachstum Ihres Gewinns und Ihrer Markenbekanntheit ist.")}
        centered
        className="text-center md:mx-auto max-w-3xl"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
        {isLoading ? (
          [1, 2, 3].map((n) => (
            <div key={n} className="h-[500px] rounded-[2rem] bg-white/5 animate-pulse border border-white/5" />
          ))
        ) : (
          services.map((service, idx) => (
            <ServiceCard key={service._id} service={service} idx={idx} />
          ))
        )}
      </div>
    </section>
  );
}

