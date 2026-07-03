import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Heart, Users, BookOpen, Gift } from "lucide-react";

const roles = [
  {
    icon: Users,
    title: "Наставничество",
    description: "Станьте наставником для ребенка из детского дома: занимайтесь вместе, играйте, показывайте, каким может быть мир.",
  },
  {
    icon: Heart,
    title: "Поддержка выпускников",
    description: "Помогайте подросткам после выхода из детского дома адаптироваться к самостоятельной жизни: с учебой, работой и жильем.",
  },
  {
    icon: BookOpen,
    title: "Обучение и мастер-классы",
    description: "Поделитесь своими знаниями и умениями — проводите мастер-классы, уроки, творческие занятия для детей.",
  },
  {
    icon: Gift,
    title: "Организация праздников",
    description: "Помогите устроить незабываемый праздник для наших подопечных — от концертов до новогодних утренников.",
  },
];

export function Volunteer() {
  return (
    <section id="volunteer" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">
            Стать волонтером
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
            Ваше время — это <span className="text-primary italic">бесценный подарок</span>
          </h2>
          <p className="text-foreground/70 text-lg leading-relaxed">
            Нам не нужны специальные навыки или большие деньги. Нужны только открытое сердце и немного свободного времени. Присоединяйтесь к нашей команде из 500+ волонтеров по всей России.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-14">
          {roles.map((role, i) => {
            const Icon = role.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group flex gap-5 bg-white rounded-2xl p-7 shadow-sm border border-border/50 hover:border-primary/30 hover:shadow-md transition-all duration-300"
              >
                <div className="w-12 h-12 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <Icon size={22} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl mb-2">{role.title}</h3>
                  <p className="text-foreground/65 leading-relaxed">{role.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <a href="https://forms.yandex.ru/u/6915e86884227c0647ef0843/" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="rounded-full px-10 shadow-lg text-base">
              Хочу стать волонтером
            </Button>
          </a>
          <p className="mt-4 text-sm text-foreground/50">
            Мы свяжемся с вами в течение 2 рабочих дней
          </p>
        </motion.div>
      </div>
    </section>
  );
}
