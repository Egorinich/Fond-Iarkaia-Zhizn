import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Heart, CheckCircle, CircleCheck, Copy, Check } from "lucide-react";

const campaignGoal = 500000;
const campaignRaised = 340000;
const campaignTitle = "Ремонт игровой комнаты в детском доме №3";

const requisites = [
  { label: "Банковская карта", value: "2202 2023 4567 8901" },
  { label: "СБП по номеру телефона", value: "+7 (921) 944-04-96" },
  { label: "Расчетный счет (юрлица)", value: "40703810900000012345" },
  { label: "ИНН / КПП", value: "7712345678 / 771201001" },
];

const amounts = [500, 1000, 2500, 5000];

const impactMap: Record<number, string> = {
  500: "Книги и творческие наборы для одного ребенка",
  1000: "Праздник с тортом для именинника детского дома",
  2500: "Неделя занятий с наставником для подростка",
  5000: "Месяц поддержки выпускника детского дома",
};

const directions = [
  { id: "children", label: "Детям-сиротам" },
  { id: "mentorship", label: "Наставничество" },
  { id: "any", label: "Куда нужнее" },
];

async function submitDonation(name: string, email: string, amount: number, direction: string, comment: string) {
  const res = await fetch(`${import.meta.env.BASE_URL}api/donate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, amount, direction, comment }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error((data as { error?: string }).error ?? "Ошибка сервера");
  }
}

export function Donate() {
  const [selected, setSelected] = useState(1000);
  const [custom, setCustom] = useState("");
  const [direction, setDirection] = useState("any");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showRequisites, setShowRequisites] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const progressPercent = Math.min(100, Math.round((campaignRaised / campaignGoal) * 100));

  const handleCopy = (value: string, index: number) => {
    navigator.clipboard.writeText(value).then(() => {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1500);
    });
  };

  const finalAmount = custom ? parseInt(custom) || 0 : selected;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (finalAmount <= 0 || !name.trim() || !email.trim()) return;
    setLoading(true);
    try {
      await submitDonation(name, email, finalAmount, direction, comment);
      setSubmitted(true);
    } catch (err) {
      alert((err as Error).message ?? "Произошла ошибка. Попробуйте ещё раз.");
    } finally {
      setLoading(false);
    }
  };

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
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-white/8 backdrop-blur-sm border border-white/10 rounded-3xl p-6 md:p-8 mb-6"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-white font-medium text-sm md:text-base">{campaignTitle}</p>
              <span className="text-primary font-bold text-sm">{progressPercent}%</span>
            </div>
            <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden mb-3">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${progressPercent}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
              />
            </div>
            <div className="flex items-center justify-between text-sm text-white/60">
              <span>Собрано {campaignRaised.toLocaleString("ru")} ₽</span>
              <span>Цель {campaignGoal.toLocaleString("ru")} ₽</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="bg-white/8 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-10"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <CircleCheck size={56} className="text-primary mx-auto mb-5" />
                <h3 className="text-2xl font-serif font-bold text-white mb-3">
                  Спасибо, {name}!
                </h3>
                <p className="text-white/60 text-lg mb-8">
                  Ваша заявка принята. Мы свяжемся с вами по email для завершения пожертвования.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setName(""); setEmail(""); setComment(""); setCustom(""); setSelected(1000); }}
                  className="text-primary/80 hover:text-primary text-sm underline transition-colors"
                >
                  Сделать ещё одно пожертвование
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit}>
                <p className="text-white/70 text-sm font-medium mb-3 uppercase tracking-wider">Выберите сумму</p>
                <div className="grid grid-cols-4 gap-3 mb-4">
                  {amounts.map((a) => (
                    <button
                      type="button"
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
                  className="w-full bg-white/8 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 outline-none focus:border-primary/60 transition"
                />
                {!custom && impactMap[selected] && (
                  <motion.p
                    key={selected}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-primary/90 text-sm mt-3 mb-6 flex items-start gap-2"
                  >
                    <Heart size={14} className="mt-0.5 shrink-0 fill-primary/80 text-primary/80" />
                    <span>{impactMap[selected]}</span>
                  </motion.p>
                )}
                {custom && <div className="mb-6" />}

                <p className="text-white/70 text-sm font-medium mb-3 uppercase tracking-wider">Направление</p>
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {directions.map((d) => (
                    <button
                      type="button"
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

                <div className="border-t border-white/10 pt-6 mb-6 space-y-3">
                  <p className="text-white/70 text-sm font-medium uppercase tracking-wider mb-4">Ваши данные</p>
                  <input
                    type="text"
                    placeholder="Ваше имя"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full bg-white/8 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 outline-none focus:border-primary/60 transition"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full bg-white/8 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 outline-none focus:border-primary/60 transition"
                  />
                  <textarea
                    placeholder="Комментарий (необязательно)"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={3}
                    className="w-full bg-white/8 border border-white/20 rounded-xl px-4 py-3 text-white placeholder:text-white/40 outline-none focus:border-primary/60 transition resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full rounded-xl text-base shadow-xl py-6 font-semibold"
                  disabled={finalAmount <= 0 || loading}
                >
                  {loading ? "Отправляем..." : `Пожертвовать${finalAmount > 0 ? ` ${finalAmount.toLocaleString("ru")} ₽` : ""}`}
                </Button>

                <div className="mt-6 flex flex-wrap justify-center gap-6 text-white/40 text-xs">
                  <span>Безопасный платеж</span>
                  <span>Отчетность публикуется</span>
                  <span>Все пожертвования целевые</span>
                </div>
              </form>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6"
          >
            <button
              type="button"
              onClick={() => setShowRequisites((v) => !v)}
              className="w-full text-center text-white/60 hover:text-white text-sm underline transition-colors"
            >
              {showRequisites ? "Скрыть реквизиты для перевода" : "Или переведите напрямую по реквизитам"}
            </button>

            {showRequisites && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-5 bg-white/8 backdrop-blur-sm border border-white/10 rounded-2xl p-6 space-y-4 overflow-hidden"
              >
                {requisites.map((r, i) => (
                  <div key={r.label} className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-white/50 text-xs uppercase tracking-wider mb-1">{r.label}</p>
                      <p className="text-white font-medium text-sm md:text-base">{r.value}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(r.value, i)}
                      className="shrink-0 w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/70 hover:bg-primary hover:text-white transition-all"
                      aria-label="Скопировать"
                    >
                      {copiedIndex === i ? <Check size={16} /> : <Copy size={15} />}
                    </button>
                  </div>
                ))}
                <p className="text-white/40 text-xs pt-2 border-t border-white/10">
                  Получатель: Благотворительная организация «Детские Забавы»
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
