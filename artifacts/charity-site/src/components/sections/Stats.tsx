import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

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
    <div ref={ref} className="text-4xl md:text-5xl font-serif font-bold text-primary mb-2">
      {formatted}{suffix}
    </div>
  );
}

export function Stats() {
  const stats = [
    { target: 12, suffix: "", label: "лет работы", sub: "" },
    { target: 4500, suffix: "+", label: "бабушек и дедушек", sub: "получили помощь" },
    { target: 2100, suffix: "+", label: "детей-сирот", sub: "посетили наши мероприятия" },
    { target: 800, suffix: "+", label: "волонтеров", sub: "в нашей команде" },
  ];

  return (
    <section className="py-20 bg-primary/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <AnimatedCounter target={stat.target} suffix={stat.suffix} />
              <div className="font-medium text-foreground mb-1">{stat.label}</div>
              <div className="text-sm text-foreground/60">{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
