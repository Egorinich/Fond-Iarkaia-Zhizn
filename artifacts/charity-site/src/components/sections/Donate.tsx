import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Heart, CheckCircle } from "lucide-react";

const amounts = [500, 1000, 2500, 5000];

const directions = [
  { id: "elderly", label: "Помощь пожилым" },
  { id: "children", label: "Детям-сиротам" },
  { id: "any", label: "Куда нужнее" },
];

export function Donate() {
  const [selected, setSelected] = useState(1000);
  const [custom, setCustom] = useState("");
  const [direction, setDirection] = useState("any");

  const finalAmount = custom ? parseInt(custom) || 0 : selected;

  return (
    <section id="donate" className="py-24 md:py-32 bg-foreground relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-secondary/15 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-6">
              <Heart size={32} className="text-primary fill-primary" />
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">
              Помочь прямо сейчас
            </h2>
            <p className="text-white/60 text-lg">
              Каждый рубль идет напрямую подопечным. Никаких посредников — только реальная помощь.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="bg-white/8 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-10"
          >
            <p className="text-white/70 text-sm font-medium mb-3 uppercase tracking-wider">Выберите сумму</p>
            <div className="grid grid-cols-4 gap-3 mb-4">
              {amounts.map((a) => (
                <button
                  key={a}
                  onClick={() => { setSelected(a); setCustom(""); }}
                  className={`py-3 rounded-xl font-semibold text-sm transition-all duration-200 border ${
                    selected === a && !custom
                      ? "bg-primary border-primary text-white shadow-lg scale-105"
                      : "border-white/20 text-white/70 hover:border-primary/50 hover:text-white"
                  }`}
                >
                  {a.toLocaleString("ru")} ₽
                </button>
              ))}
            </div>
            <input
              type="number"
              placeholder="Своя сумма, ₽"
              value={custom}
              onChange={(e) => { setCustom(e.target.value); setSelected(0); }}
              className="w-full bg-white/8 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 outline-none focus:border-primary/60 transition mb-6"
            />

            <p className="text-white/70 text-sm font-medium mb-3 uppercase tracking-wider">Направление</p>
            <div className="grid grid-cols-3 gap-3 mb-8">
              {directions.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setDirection(d.id)}
                  className={`py-3 px-2 rounded-xl text-sm font-medium transition-all duration-200 border flex items-center justify-center gap-2 ${
                    direction === d.id
                      ? "bg-primary/20 border-primary text-primary"
                      : "border-white/20 text-white/60 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {direction === d.id && <CheckCircle size={14} />}
                  {d.label}
                </button>
              ))}
            </div>

            <Button
              size="lg"
              className="w-full rounded-xl text-base shadow-xl py-6 font-semibold"
              disabled={finalAmount <= 0}
            >
              Пожертвовать {finalAmount > 0 ? `${finalAmount.toLocaleString("ru")} ₽` : ""}
            </Button>

            <div className="mt-6 flex flex-wrap justify-center gap-6 text-white/40 text-xs">
              <span>Безопасный платеж</span>
              <span>Отчетность публикуется</span>
              <span>Все пожертвования целевые</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
