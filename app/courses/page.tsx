export default function CoursesPage() {
  return (
    <main className="min-h-screen bg-background">

      {/* Шапка */}
      <header className="border-b border-border px-6 py-4 flex items-center justify-between">
        <a href="/">
          <span className="font-heading text-2xl text-gold">САХА</span>
          <span className="font-heading text-2xl text-text-primary">МАСТЕР</span>
        </a>
        <nav className="hidden md:flex gap-8 text-text-secondary text-sm">
          <a href="/courses" className="text-gold">Курсы</a>
          <a href="/articles" className="hover:text-gold transition-colors">Статьи</a>
          <a href="/about" className="hover:text-gold transition-colors">О проекте</a>
        </nav>
        <button className="border border-gold text-gold px-4 py-2 text-sm hover:bg-gold hover:text-background transition-all">
          Войти
        </button>
      </header>

      {/* Орнамент */}
      <div className="ornament" />

      {/* Заголовок */}
      <section className="px-6 py-16 max-w-6xl mx-auto fade-in">
        <p className="text-aurora text-sm tracking-widest uppercase mb-4">
          Обучение
        </p>
        <h1 className="font-heading text-5xl text-text-primary mb-4">
          Курсы
        </h1>
        <p className="text-text-secondary text-lg max-w-2xl">
          Углублённое изучение народных художественных промыслов Якутии
        </p>
      </section>

      {/* Орнамент */}
      <div className="ornament" />

      {/* Список курсов */}
      <section className="px-6 py-16 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">

          {/* Курс 1 */}
          <a href="/courses/jewelry" className="group">
            <div className="bg-surface border border-border p-8 hover:border-gold transition-all h-full">
              <div className="flex items-center justify-between mb-6">
                <span className="text-aurora text-xs tracking-widest uppercase">Курс 1</span>
                <span className="text-text-secondary text-xs border border-border px-3 py-1">
                  8 уроков
                </span>
              </div>
              <h2 className="font-heading text-3xl text-text-primary mb-4 group-hover:text-gold transition-colors">
                Якутское ювелирное искусство
              </h2>
              <p className="text-text-secondary mb-8">
                История и техники создания традиционных украшений.
                От древних орнаментов до современных мастеров ювелирного дела Якутии.
              </p>
              <div className="border-t border-border pt-6 flex items-center justify-between">
                <div className="flex gap-4 text-text-secondary text-xs">
                  <span>🎥 Видеоуроки</span>
                  <span>📄 Материалы</span>
                </div>
                <span className="text-gold text-sm group-hover:underline">
                  Начать курс →
                </span>
              </div>
            </div>
          </a>

          {/* Курс 2 */}
          <a href="/courses/carving" className="group">
            <div className="bg-surface border border-border p-8 hover:border-gold transition-all h-full">
              <div className="flex items-center justify-between mb-6">
                <span className="text-aurora text-xs tracking-widest uppercase">Курс 2</span>
                <span className="text-text-secondary text-xs border border-border px-3 py-1">
                  6 уроков
                </span>
              </div>
              <h2 className="font-heading text-3xl text-text-primary mb-4 group-hover:text-gold transition-colors">
                Резьба по кости и дереву
              </h2>
              <p className="text-text-secondary mb-8">
                Традиционные орнаменты и техники резьбы народов Якутии.
                Символика узоров и инструменты мастера.
              </p>
              <div className="border-t border-border pt-6 flex items-center justify-between">
                <div className="flex gap-4 text-text-secondary text-xs">
                  <span>🎥 Видеоуроки</span>
                  <span>📄 Материалы</span>
                </div>
                <span className="text-gold text-sm group-hover:underline">
                  Начать курс →
                </span>
              </div>
            </div>
          </a>

        </div>
      </section>

      {/* Футер */}
      <footer className="border-t border-border px-6 py-8 mt-16">
        <div className="ornament mb-8" />
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <span className="font-heading text-xl text-gold">САХА</span>
            <span className="font-heading text-xl text-text-primary">МАСТЕР</span>
          </div>
          <p className="text-text-secondary text-sm">
            © 2025 СахаМастер — Народные промыслы Республики Саха (Якутия)
          </p>
        </div>
      </footer>

    </main>
  )
}
