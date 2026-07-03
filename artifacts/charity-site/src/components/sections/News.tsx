import { motion } from "framer-motion";
import { CalendarDays, ArrowRight } from "lucide-react";

const news = [
  {
    date: "18 июня 2026",
    title: "Летний лагерь для 40 детей из подшефных детских домов",
    excerpt: "В этом году благодаря вашим пожертвованиям мы отправили ребят на смену в загородный лагерь — с походами, спортом и новыми друзьями.",
  },
  {
    date: "2 мая 2026",
    title: "Открыли программу наставничества для подростков 14–17 лет",
    excerpt: "Теперь у каждого подростка есть возможность найти взрослого друга, который поможет с выбором профессии и просто будет рядом.",
  },
  {
    date: "14 марта 2026",
    title: "Отремонтировали игровую комнату в детском доме №3",
    excerpt: "Собрали 480 000 ₽ на новую мебель, ковры и развивающие игры — теперь у детей есть уютное пространство для отдыха и творчества.",
  },
];

export function News() {
  return (
    <section id="news" className="py-24 md:py-32 bg-primary/5">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">
            Новости фонда
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
            Что происходит <span className="text-secondary italic">прямо сейчас</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {news.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-white rounded-2xl p-7 shadow-sm border border-border/50 hover:border-primary/30 hover:shadow-md transition-all duration-300 flex flex-col"
            >
              <div className="flex items-center gap-2 text-foreground/50 text-xs font-medium uppercase tracking-wider mb-4">
                <CalendarDays size={14} className="text-primary" />
                <span>{item.date}</span>
              </div>
              <h3 className="font-serif font-bold text-lg mb-3 leading-snug">{item.title}</h3>
              <p className="text-foreground/65 text-sm leading-relaxed flex-1">{item.excerpt}</p>
              <div className="mt-5 flex items-center gap-1.5 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span>Подробнее</span>
                <ArrowRight size={14} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
