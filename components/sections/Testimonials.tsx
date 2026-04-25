import SectionHeading from "@/components/ui/SectionHeading";

const testimonials = [
  {
    initials: "АИ",
    name: "Имя Фамилия", // TODO: Заменить на реальный отзыв
    company: "Название компании, Берлин",
    text: "Работа с artipixel превзошла все ожидания. Сайт получился именно таким, как мы хотели — быстрым, стильным и очень удобным. TODO: заменить на настоящий отзыв после получения.",
  },
  {
    initials: "МК",
    name: "Имя Фамилия", // TODO: Заменить на реальный отзыв
    company: "Название компании, Берлин",
    text: "Очень профессиональный подход. Никаких лишних вопросов, всё четко по делу и в срок. Теперь у нашего бизнеса есть лицо в интернете. TODO: заменить на настоящий отзыв.",
  },
  {
    initials: "СП",
    name: "Имя Фамилия", // TODO: Заменить на реальный отзыв
    company: "Название компании, Берлин",
    text: "Дизайн и функциональность на высоте. artipixel всегда на связи и готов помочь с любыми правками. Определенно рекомендую. TODO: заменить на настоящий отзыв.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-surface-2/10">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          overline="Отзывы"
          title="Что говорят клиенты"
          centered
          className="text-center md:mx-auto"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-surface border border-border-custom relative"
            >
              <div className="flex gap-1 mb-6 text-accent">
                {[...Array(5)].map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <p className="text-muted italic leading-relaxed mb-8">
                "{t.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-surface-2 flex items-center justify-center font-bold text-accent border border-border-custom">
                  {t.initials}
                </div>
                <div>
                  <h4 className="font-bold text-sm">{t.name}</h4>
                  <p className="text-xs text-muted mt-1">{t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
