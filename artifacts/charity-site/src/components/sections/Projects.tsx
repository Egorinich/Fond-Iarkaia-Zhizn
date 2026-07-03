import { motion } from "framer-motion";
import { Monitor, BookOpen, Home, HeartPulse, Music, ShoppingBasket } from "lucide-react";

const projects = [
  {
    icon: Home,
    title: "Визиты домой",
    description: "Волонтеры регулярно навещают одиноких пожилых людей дома — помогают по хозяйству, сопровождают на прогулках и просто составляют компанию.",
    tag: "Пожилые",
    color: "primary",
  },
  {
    icon: BookOpen,
    title: "Наставничество",
    description: "Программа менторства для детей из детских домов: взрослые волонтеры становятся старшими друзьями и помогают с учебой и жизненным выбором.",
    tag: "Дети",
    color: "secondary",
  },
  {
    icon: Music,
    title: "Праздники и концерты",
    description: "Организуем тематические праздники, концерты и чаепития в домах-интернатах и детских учреждениях — несколько раз в месяц по всему региону.",
    tag: "Оба направления",
    color: "primary",
  },
  {
    icon: ShoppingBasket,
    title: "Продуктовая помощь",
    description: "Еженедельные доставки продуктов и товаров первой необходимости для пожилых людей, которые не могут самостоятельно выходить из дома.",
    tag: "Пожилые",
    color: "primary",
  },
  {
    icon: HeartPulse,
    title: "Поддержка выпускников",
    description: "Помогаем подросткам после выхода из детского дома: с документами, жильем, первым трудоустройством и адаптацией к самостоятельной жизни.",
    tag: "Дети",
    color: "secondary",
  },
  {
    icon: Monitor,
    title: "Цифровая грамотность",
    description: "Учим пожилых людей пользоваться смартфонами и компьютерами — чтобы они могли общаться с близкими и не чувствовать себя оторванными от мира.",
    tag: "Пожилые",
    color: "primary",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">
            Наши программы
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
            Что мы делаем <span className="text-secondary italic">каждый день</span>
          </h2>
          <p className="text-foreground/70 text-lg leading-relaxed">
            Шесть активных программ помощи, которые работают прямо сейчас. Каждая из них — это десятки реальных людей, чья жизнь стала немного ярче.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((p, i) => {
            const Icon = p.icon;
            const isPrimary = p.color === "primary";
            return (
              <motion.div
                key={i}
                variants={item}
                className="group bg-background border border-border/50 rounded-2xl p-7 hover:border-primary/30 hover:shadow-md transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all duration-300 ${
                  isPrimary
                    ? "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white"
                    : "bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-white"
                }`}>
                  <Icon size={22} />
                </div>
                <span className={`text-xs font-medium tracking-wider uppercase mb-3 block ${
                  isPrimary ? "text-primary/70" : "text-secondary/70"
                }`}>
                  {p.tag}
                </span>
                <h3 className="font-serif font-bold text-xl mb-3">{p.title}</h3>
                <p className="text-foreground/65 leading-relaxed text-sm">{p.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
