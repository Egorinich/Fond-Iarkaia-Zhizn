import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const contacts = [
  {
    icon: Phone,
    title: "Телефон",
    value: "+7 (812) 944-04-96",
    sub: "Пн–Пт, 9:00–18:00",
    href: "tel:+78129440496",
  },
  {
    icon: Mail,
    title: "Email",
    value: "brightlifefund@gmail.com",
    sub: "Ответим в течение суток",
    href: "mailto:brightlifefund@gmail.com",
  },
  {
    icon: Send,
    title: "Telegram",
    value: "@yarkaya_zhizn",
    sub: "Быстрый способ связи",
    href: "https://t.me/yarkaya_zhizn",
  },
  {
    icon: MapPin,
    title: "Адрес",
    value: "г. Москва, ул. Солнечная, 14",
    sub: "офис 3, вход со двора",
    href: "https://maps.google.com",
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-primary/5">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-xl mx-auto mb-14"
        >
          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">
            Контакты
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
            Мы всегда <span className="text-secondary italic">на связи</span>
          </h2>
          <p className="text-foreground/70 text-lg">
            Напишите нам по любому вопросу — о волонтерстве, пожертвованиях или партнерстве.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
          {contacts.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.a
                key={i}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-white rounded-2xl p-7 shadow-sm border border-border/50 hover:border-primary/30 hover:shadow-md transition-all duration-300 flex flex-col items-start gap-4 no-underline"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <Icon size={22} />
                </div>
                <div>
                  <div className="text-xs font-medium text-foreground/50 uppercase tracking-wider mb-1">{c.title}</div>
                  <div className="font-semibold text-foreground group-hover:text-primary transition-colors">{c.value}</div>
                  <div className="text-sm text-foreground/55 mt-0.5">{c.sub}</div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
