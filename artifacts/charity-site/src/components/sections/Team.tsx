import { motion } from "framer-motion";

const members = [
  {
    name: "Варвара Сытина",
    role: "Специалист по работе с детьми-сиротами",
    photo: "/varvara-sytina.jpg",
  },
  {
    name: "Егор Колосов",
    role: "Специалист по работе с детьми-сиротами",
    photo: "/egor-kolosov.jpg",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function Team() {
  return (
    <section id="team" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-xl mx-auto mb-16"
        >
          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">
            Наши люди
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
            Команда <span className="text-secondary italic">фонда</span>
          </h2>
          <p className="text-foreground/65 text-lg leading-relaxed">
            Объединяет неравнодушных людей, волонтёров, партнёров и НКО для помощи тем, кто находится в трудной жизненной ситуации.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-2 max-w-xl mx-auto gap-5 md:gap-6"
        >
          {members.map((member) => (
            <motion.div key={member.name} variants={item} className="group">
              <div className="relative overflow-hidden rounded-2xl aspect-square mb-3 shadow-sm">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <p className="text-white font-bold text-sm leading-snug">{member.name}</p>
                  <p className="text-white/80 text-xs mt-0.5 leading-snug">{member.role}</p>
                </div>
              </div>
              <p className="font-semibold text-foreground text-sm leading-snug">{member.name}</p>
              <p className="text-foreground/55 text-xs mt-0.5 leading-snug">{member.role}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
