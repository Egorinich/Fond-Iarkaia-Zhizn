import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Coffee } from "lucide-react";

export function Elderly() {
  return (
    <section id="elderly" className="py-24 md:py-32 overflow-hidden relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="aspect-[4/5] rounded-[2rem] bg-muted relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent z-10" />
              <img 
                src="https://images.unsplash.com/photo-1544465544-1b71aee9dfa3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Пожилая женщина улыбается" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative card */}
            <div className="absolute -bottom-8 -right-8 md:-right-12 bg-white p-6 rounded-2xl shadow-xl max-w-[240px] z-20">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Coffee size={20} />
                </div>
                <div className="font-serif font-bold text-lg">Уютные беседы</div>
              </div>
              <p className="text-sm text-foreground/70">Чашка чая и искренний разговор — иногда это все, что нужно для счастья.</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">
              Помощь пожилым
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
              Никто не должен <br />оставаться <span className="text-secondary italic">в одиночестве</span>
            </h2>
            
            <div className="space-y-6 text-foreground/70 text-lg mb-10">
              <p>
                Старость часто приносит с собой тишину пустой квартиры. Мы приходим к бабушкам и дедушкам, чтобы наполнить их дни смыслом и теплом.
              </p>
              <p>
                Наши волонтеры помогают с бытовыми делами, приносят продукты, сопровождают на прогулках и просто сидят рядом, слушая истории из жизни. Мы регулярно организуем концерты и чаепития в домах-интернатах для престарелых.
              </p>
            </div>

            <Button size="lg" className="rounded-full shadow-md px-8">
              Поддержать программу
            </Button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
