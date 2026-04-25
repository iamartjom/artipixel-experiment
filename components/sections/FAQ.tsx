'use client';

import { useState, useEffect } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { client } from "@/lib/sanity";
import { getFAQsQuery } from "@/lib/queries";

const defaultFaqs = [
  {
    question: "Вы используете готовые шаблоны?",
    answer: "Нет. Я создаю уникальный дизайн с нуля для каждого проекта. Ваш бренд уникален, и сайт должен это отражать, выделяя вас среди конкурентов, а не копируя их.",
  },
  {
    question: "Поможете ли вы с текстами и контентом?",
    answer: "Да. Дизайн работает только вместе с сильным текстом. Я помогаю составить правильную структуру продающего текста (копирайтинг), чтобы сайт конвертировал.",
  },
  {
    question: "Смогу ли я сам менять информацию на сайте?",
    answer: "Абсолютно. Я интегрирую удобную и современную CMS-систему (Sanity). Вы сможете легко редактировать тексты, фото и добавлять новые проекты, как в обычных соцсетях.",
  },
  {
    question: "Какие сроки создания сайта?",
    answer: "Качественный Landing Page занимает около 2-3 недель. Многостраничный корпоративный сайт — от 4 недель. Точные сроки мы фиксируем в договоре после брифа.",
  },
  {
    question: "Как формируется стоимость?",
    answer: "Стоимость зависит от задачи: одностраничный это лендинг или сложный корпоративный портал. После первого созвона вы получаете детальную смету с фиксированной ценой. Никаких скрытых доплат.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [faqs, setFaqs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchFaqs() {
      try {
        const data = await client.fetch(getFAQsQuery);
        if (data && data.length > 0) {
          setFaqs(data);
        } else {
          setFaqs(defaultFaqs);
        }
      } catch (error) {
        console.error("Error fetching FAQs:", error);
        setFaqs(defaultFaqs);
      } finally {
        setIsLoading(false);
      }
    }
    fetchFaqs();
  }, []);

  return (
    <section className="py-32 px-6 max-w-4xl mx-auto relative z-10">
      <SectionHeading
        overline="Ответы на вопросы"
        title="Часто задаваемые вопросы"
        centered
        className="text-center md:mx-auto"
      />

      <div className="mt-20">
        {isLoading ? (
          [1, 2, 3].map((n) => (
            <div key={n} className="h-20 mb-4 rounded-[2rem] bg-white/5 animate-pulse border border-white/5" />
          ))
        ) : (
          faqs.map((faq, idx) => (
            <div key={faq._id || idx} className="mb-4">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className={`w-full p-6 md:p-8 flex items-center justify-between text-left transition-all duration-300 rounded-[2rem] border ${
                  openIndex === idx 
                    ? "bg-[#0a0f18] border-[#21d4ed]/30 shadow-[0_0_30px_rgba(33,212,237,0.1)]" 
                    : "bg-[#0a0f18]/40 border-white/5 hover:border-white/20 hover:bg-[#0a0f18]"
                }`}
              >
                <span className={`text-xl font-bold pr-8 transition-colors ${
                  openIndex === idx ? "text-[#21d4ed]" : "text-white"
                }`}>
                  {faq.question}
                </span>
                <div className={`shrink-0 w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-300 ${
                  openIndex === idx 
                    ? "bg-[#21d4ed] border-[#21d4ed] text-black" 
                    : "border-white/10 text-white/50 bg-white/5"
                }`}>
                  {openIndex === idx ? <Minus size={20} strokeWidth={2.5} /> : <Plus size={20} />}
                </div>
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0, marginTop: 0 }}
                    animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                    exit={{ height: 0, opacity: 0, marginTop: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden px-6 md:px-8"
                  >
                    <p className="pb-8 text-white/60 text-lg leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

