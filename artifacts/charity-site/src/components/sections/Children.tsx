import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

export function Children() {
  return (
    <section id="children" className="py-24 md:py-32 overflow-hidden relative bg-primary/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row-reverse items-center gap-12 lg:gap-20">

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="aspect-[4/5] rounded-[2rem] bg-muted relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent z-10" />
              <img
                src="https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Дети на мероприятии"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 md:-left-12 bg-white p-6 rounded-2xl shadow-xl max-w-[240px] z-20">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                  <Star size={20} />
                </div>
                <div className="font-serif font-bold text-lg">Яркие события</div>
              </div>
              <p className="text-sm text-foreground/70">Праздники, мастер-классы и поездки — каждый ребенок заслуживает ярких воспоминаний.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <span className="text-secondary font-medium tracking-wider uppercase text-sm mb-4 block">
              Помощь детям-сиротам
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
              Каждый ребенок <br />достоин <span className="text-primary italic">любящей семьи</span>
            </h2>

            <div className="space-y-6 text-foreground/70 text-lg mb-10">
              <p>
                Детский дом — это не конец истории, это её начало. Мы верим, что каждый ребенок-сирота способен вырасти счастливым, любящим и любимым человеком.
              </p>
              <p>
                Наши волонтеры регулярно приходят в детские дома: проводят занятия, организуют праздники, помогают с учебой. Мы также поддерживаем подростков при выходе из интернатов — с жильем, документами и первой работой.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-10">
              {[
                { label: "Детских домов", value: "3" },
                { label: "Мероприятий в год", value: "140+" },
                { label: "Детей под опекой", value: "300" },
                { label: "Выпускников поддержано", value: "580+" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-2xl p-4 shadow-sm"
                >
                  <div className="text-2xl font-serif font-bold text-secondary">{item.value}</div>
                  <div className="text-sm text-foreground/60 mt-1">{item.label}</div>
                </motion.div>
              ))}
            </div>

            <Button size="lg" className="rounded-full shadow-md px-8 bg-secondary hover:bg-secondary/90">
              Поддержать детей
            </Button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
