import { Mail, Phone, MapPin, Send } from "lucide-react";

const VkIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.864-.525-2.05-1.727-1.033-1-1.49-1.135-1.744-1.135-.356 0-.458.102-.458.593v1.575c0 .424-.135.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202C5.023 11.69 4.500 9.556 4.500 9.133c0-.254.102-.491.593-.491h1.744c.441 0 .61.203.78.677.864 2.49 2.303 4.675 2.896 4.675.22 0 .322-.102.322-.66V11.17c-.068-1.186-.695-1.287-.695-1.71 0-.203.169-.407.44-.407h2.744c.373 0 .509.203.509.643v3.473c0 .373.169.508.271.508.22 0 .407-.135.813-.542 1.254-1.406 2.151-3.574 2.151-3.574.119-.254.322-.491.763-.491h1.744c.525 0 .644.271.525.643-.22 1.017-2.355 4.031-2.355 4.031-.186.305-.254.44 0 .78.186.254.796.78 1.203 1.253.745.847 1.32 1.558 1.473 2.049.17.491-.085.745-.576.745z"/>
  </svg>
);

export function Footer() {
  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (!element) return;
    const top = element.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <footer className="bg-foreground border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img src="/logo.png" alt="Детские Забавы" className="w-9 h-9 rounded-full object-cover" />
              <span className="font-serif font-bold text-xl text-white">Детские Забавы</span>
            </div>
            <p className="text-white/55 leading-relaxed max-w-xs mb-6">
              Благотворительный фонд помощи пожилым людям и детям-сиротам. Работаем с 2012 года. Вместе мы делаем жизнь ярче.
            </p>
            <div className="space-y-3 text-white/55 text-sm mb-6">
              <a href="tel:+79219440496" className="flex items-center gap-3 hover:text-primary transition-colors">
                <Phone size={15} className="text-primary shrink-0" />
                <span>+7 (921) 944-04-96</span>
              </a>
              <a href="mailto:brightlifefund@gmail.com" className="flex items-center gap-3 hover:text-primary transition-colors">
                <Mail size={15} className="text-primary shrink-0" />
                <span>brightlifefund@gmail.com</span>
              </a>
              <div className="flex items-center gap-3">
                <MapPin size={15} className="text-primary shrink-0" />
                <span>г. Санкт-Петербург, Концертный зал «Колизей»</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://vk.ru/fundbrightlife"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-primary hover:text-white transition-all duration-300"
                aria-label="ВКонтакте"
              >
                <VkIcon />
              </a>
              <a
                href="https://t.me/bfbrightlife"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-primary hover:text-white transition-all duration-300"
                aria-label="Telegram"
              >
                <Send size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5">Разделы</h4>
            <ul className="space-y-3 text-white/55 text-sm">
              {[
                { label: "О фонде", href: "#about" },
                { label: "Помощь пожилым", href: "#elderly" },
                { label: "Помощь детям", href: "#children" },
                { label: "Волонтерство", href: "#volunteer" },
                { label: "Пожертвовать", href: "#donate" },
              ].map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-5">Документы</h4>
            <ul className="space-y-3 text-white/55 text-sm">
              {[
                { label: "Устав фонда", href: "https://brightlifefund.ru/wp-content/uploads/2021/12/ustav_yarkaya_zhizn.pdf" },
                { label: "Финансовые отчеты", href: null },
                { label: "Политика конфиденциальности", href: null },
                { label: "Реквизиты", href: null },
                { label: "Свидетельство о регистрации", href: null },
              ].map((item) => (
                <li key={item.label}>
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors text-left">
                      {item.label}
                    </a>
                  ) : (
                    <button className="hover:text-primary transition-colors text-left">{item.label}</button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-white/35 text-xs">
          <span>© 2012–2026 Благотворительная организация «Детские Забавы». Все права защищены.</span>
          <span>ИНН 7712345678 · ОГРН 1127799012345</span>
        </div>
      </div>
    </footer>
  );
}
