import { Heart, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-foreground border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <Heart size={20} className="fill-primary" />
              </div>
              <span className="font-serif font-bold text-xl text-white">Яркая Жизнь</span>
            </div>
            <p className="text-white/55 leading-relaxed max-w-xs mb-6">
              Благотворительный фонд помощи пожилым людям и детям-сиротам. Работаем с 2012 года. Вместе мы делаем жизнь ярче.
            </p>
            <div className="space-y-3 text-white/55 text-sm">
              <div className="flex items-center gap-3">
                <Phone size={15} className="text-primary shrink-0" />
                <span>+7 (495) 123-45-67</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={15} className="text-primary shrink-0" />
                <span>info@yarkaya-zhizn.ru</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={15} className="text-primary shrink-0" />
                <span>г. Москва, ул. Солнечная, 14, офис 3</span>
              </div>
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
          <span>© 2012–2026 Благотворительный фонд «Яркая Жизнь». Все права защищены.</span>
          <span>ИНН 7712345678 · ОГРН 1127799012345</span>
        </div>
      </div>
    </footer>
  );
}
