import { motion } from "framer-motion";

export function Stats() {
  const stats = [
    { number: "12", label: "лет работы", suffix: "" },
    { number: "4 500+", label: "бабушек и дедушек", suffix: "получили помощь" },
    { number: "2 100+", label: "детей-сирот", suffix: "посетили наши мероприятия" },
    { number: "800+", label: "волонтеров", suffix: "в нашей команде" },
  ];

  return (
    <section className="py-20 bg-primary/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-serif font-bold text-primary mb-2">
                {stat.number}
              </div>
              <div className="font-medium text-foreground mb-1">
                {stat.label}
              </div>
              <div className="text-sm text-foreground/60">
                {stat.suffix}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
