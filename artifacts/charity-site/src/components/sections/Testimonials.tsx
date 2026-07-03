import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Волонтеры фонда стали для нашей мамы настоящей отдушиной. Она снова улыбается, ждет их визитов и рассказывает нам о новых друзьях. Спасибо, что делаете это.",
    name: "Елена",
    role: "дочь подопечной",
  },
  {
    quote: "Я пришла в фонд просто помочь один раз, а осталась на два года. Дети из детского дома, с которыми я занимаюсь, научили меня радоваться простым вещам больше, чем я их — чему-то новому.",
    name: "Мария",
    role: "волонтёр",
  },
  {
    quote: "Мы сотрудничаем с «Яркой Жизнью» уже несколько лет и всегда видим прозрачную отчетность и реальные результаты. Это редкость, и именно поэтому мы продолжаем поддерживать фонд.",
    name: "Дмитрий",
    role: "партнёр фонда",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-primary/5">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">
            Отзывы
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
            Что говорят <span className="text-secondary italic">о нас</span>
          </h2>
          <p className="text-foreground/70 text-lg leading-relaxed">
            Слова тех, кто рядом с нами каждый день — подопечные, волонтёры и партнёры фонда.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid md:grid-cols-3 gap-6"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={item}
              className="bg-white rounded-2xl p-8 shadow-sm border border-border/50 flex flex-col"
            >
              <Quote size={28} className="text-primary/30 mb-4 shrink-0" />
              <p className="text-foreground/75 leading-relaxed mb-6 flex-1">"{t.quote}"</p>
              <div>
                <p className="font-semibold text-foreground">{t.name}</p>
                <p className="text-sm text-foreground/50">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
