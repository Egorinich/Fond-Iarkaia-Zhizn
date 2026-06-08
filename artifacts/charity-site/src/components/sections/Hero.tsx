import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Users, FileText } from "lucide-react";

export function Hero() {
  const scrollToDonate = () => {
    document.querySelector("#donate")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-primary/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 rounded-full bg-secondary/10 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
              Благотворительный фонд · с 2012 года
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground leading-[1.1] mb-6">
              Свет там, где <br className="hidden md:block" />
              <span className="text-primary italic">он нужен больше всего.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="text-lg md:text-xl text-foreground/70 mb-10 max-w-2xl leading-relaxed"
          >
            Мы объединяем неравнодушных людей, чтобы вернуть радость жизни тем, кто оказался в одиночестве: одиноким бабушкам и дедушкам, и детям-сиротам. Ваша поддержка возвращает им веру в чудо.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 mb-12"
          >
            <Button size="lg" className="rounded-full px-8 text-base shadow-lg" onClick={scrollToDonate}>
              Поддержать фонд
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 text-base border-border bg-transparent hover:bg-black/5" onClick={scrollToAbout}>
              Узнать больше
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
            className="flex flex-wrap items-center gap-6 text-sm text-foreground/55"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-primary shrink-0" />
              <span>Отчётность публикуется</span>
            </div>
            <div className="flex items-center gap-2">
              <Users size={16} className="text-primary shrink-0" />
              <span>800+ волонтёров</span>
            </div>
            <div className="flex items-center gap-2">
              <FileText size={16} className="text-primary shrink-0" />
              <span>Официально зарегистрирован</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
