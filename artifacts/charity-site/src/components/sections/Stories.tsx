import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const stories = [
  {
    name: "Соня, 9 лет",
    quote: "Раньше я думала, что дни рождения бывают только в мультиках. В этом году волонтеры устроили мне настоящий праздник с тортом и подарками!",
    image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tag: "Праздник",
  },
  {
    name: "Данил, 15 лет",
    quote: "Наставник помог мне поверить, что после интерната жизнь не заканчивается. Сейчас я учусь на программиста и мечтаю о своей квартире.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tag: "Наставничество",
  },
  {
    name: "Маша, 7 лет",
    quote: "Мне подарили книжку с картинками, и волонтер читал её мне вслух каждую неделю. Теперь я тоже хочу научиться читать сама.",
    image: "https://images.unsplash.com/photo-1503457574465-5a5c1a71953a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tag: "Обучение",
  },
];

export function Stories() {
  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-20 right-10 text-secondary/10 pointer-events-none">
        <Sparkles size={140} strokeWidth={1} />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-secondary font-medium tracking-wider uppercase text-sm mb-4 block">
            Живые истории
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
            Истории, которые <span className="text-primary italic">случились благодаря вам</span>
          </h2>
          <p className="text-foreground/70 text-lg leading-relaxed">
            За каждой цифрой в отчете стоит ребенок с именем, мечтой и своей маленькой победой.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {stories.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group rounded-3xl overflow-hidden bg-background border border-border/50 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={s.image}
                  alt={s.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-secondary text-xs font-semibold px-3 py-1.5 rounded-full">
                  {s.tag}
                </span>
              </div>
              <div className="p-6">
                <p className="text-foreground/70 leading-relaxed mb-4 italic">"{s.quote}"</p>
                <p className="font-serif font-bold text-lg text-foreground">{s.name}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
