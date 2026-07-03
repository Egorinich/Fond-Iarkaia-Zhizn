import { motion } from "framer-motion";
import { HeartHandshake, Sun, Users } from "lucide-react";

export function About() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
  };

  return (
    <section id="about" className="py-24 md:py-32 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-serif font-bold mb-6 text-foreground"
          >
            Каждый человек заслуживает <span className="text-secondary italic">теплого отношения</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-foreground/70 leading-relaxed"
          >
            «Детские Забавы» — это не просто организация, это сообщество людей с горячими сердцами. Мы не спасаем весь мир, но мы меняем миры конкретных людей. Мы приносим праздник в дома престарелых и дарим внимание детям, оставшимся без родителей.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto mb-16 md:mb-24"
        >
          <div className="rounded-3xl overflow-hidden shadow-xl">
            <img
              src="/about.jpg"
              alt="14 лет организации Детские Забавы — команда фонда"
              className="w-full h-auto object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12"
        >
          <motion.div variants={item} className="flex flex-col items-center text-center p-6">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 text-primary transform rotate-3">
              <HeartHandshake size={32} />
            </div>
            <h3 className="text-xl font-bold font-serif mb-4">Искренняя забота</h3>
            <p className="text-foreground/70">
              Мы не формальная организация. Наши волонтеры становятся настоящими друзьями для подопечных.
            </p>
          </motion.div>

          <motion.div variants={item} className="flex flex-col items-center text-center p-6">
            <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6 text-secondary transform -rotate-3">
              <Sun size={32} />
            </div>
            <h3 className="text-xl font-bold font-serif mb-4">Светлые моменты</h3>
            <p className="text-foreground/70">
              Даже в самые трудные времена можно найти повод для улыбки. Мы организуем праздники и теплые встречи.
            </p>
          </motion.div>

          <motion.div variants={item} className="flex flex-col items-center text-center p-6">
            <div className="w-16 h-16 rounded-2xl bg-accent/20 flex items-center justify-center mb-6 text-accent-foreground transform rotate-3">
              <Users size={32} />
            </div>
            <h3 className="text-xl font-bold font-serif mb-4">Живое сообщество</h3>
            <p className="text-foreground/70">
              Вместе мы создаем среду, в которой нет места одиночеству. Любой может стать частью нашей большой семьи.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
