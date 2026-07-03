import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Куда именно идут мои пожертвования?",
    answer: "100% пожертвований направляются напрямую на программы помощи: продукты и товары первой необходимости для пожилых людей, материалы для занятий с детьми, организация праздников и поддержку выпускников детских домов. Административные расходы фонд покрывает отдельно, за счет грантов и партнерских средств.",
  },
  {
    question: "Как я узнаю, что моя помощь дошла до адресата?",
    answer: "Фонд регулярно публикует отчеты о расходовании средств и фотоотчеты с мероприятий. Также вы можете подписаться на нашу рассылку и социальные сети, чтобы следить за жизнью подопечных фонда.",
  },
  {
    question: "Могу ли я помогать не деньгами, а своим временем?",
    answer: "Да, и мы будем этому очень рады! Заполните форму в разделе «Волонтерство» — мы подберем формат помощи, который подходит именно вам: визиты к пожилым людям, занятия с детьми, организация мероприятий или разовая помощь на акциях.",
  },
  {
    question: "Могут ли компании и организации сотрудничать с фондом?",
    answer: "Да, мы открыты к партнерству с бизнесом: корпоративное волонтерство, благотворительные акции, регулярные пожертвования или предоставление товаров и услуг. Напишите нам на почту или в Telegram, чтобы обсудить формат сотрудничества.",
  },
  {
    question: "Как оформить пожертвование как юридическое лицо?",
    answer: "Свяжитесь с нами по телефону или email — мы предоставим реквизиты фонда, необходимые документы и договор пожертвования для бухгалтерии вашей компании.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">
            Частые вопросы
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
            Остались <span className="text-secondary italic">вопросы?</span>
          </h2>
        </motion.div>

        <div className="max-w-2xl mx-auto space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="border border-border/60 rounded-2xl overflow-hidden bg-background"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 text-left px-6 py-5"
                >
                  <span className="font-semibold text-foreground">{faq.question}</span>
                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-primary transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-foreground/65 leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
