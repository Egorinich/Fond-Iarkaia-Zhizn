import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { motion } from "framer-motion";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1800;
    const step = 16;
    const increment = target / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setValue(target);
        clearInterval(timer);
      } else {
        setValue(Math.floor(start));
      }
    }, step);
    return () => clearInterval(timer);
  }, [isInView, target]);

  const formatted = value >= 1000
    ? value.toLocaleString("ru")
    : value.toString();

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-serif font-bold text-primary mb-1">
      {formatted}{suffix}
    </div>
  );
}

export function Stats() {
  const stats = [
    { target: 15, suffix: "", label: "лет работы", sub: "с 2012 года" },
    { target: 300, suffix: "", label: "детей-сирот", sub: "в 3 подшефных детских домах" },
    { target: 140, suffix: "+", label: "мероприятий в год", sub: "праздники и занятия" },
    { target: 500, suffix: "", label: "волонтёров", sub: "в нашей команде" },
  ];

  return (
    <section className="py-20 bg-primary/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white/60 to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-xs font-semibold uppercase tracking-widest text-primary/70 mb-10"
        >
          Фонд в цифрах
        </motion.p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 divide-y-2 md:divide-y-0 md:divide-x divide-primary/10">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center md:px-8 py-4 md:py-0"
            >
              <AnimatedCounter target={stat.target} suffix={stat.suffix} />
              <div className="font-semibold text-foreground text-sm md:text-base mb-0.5">{stat.label}</div>
              <div className="text-xs md:text-sm text-foreground/50">{stat.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
