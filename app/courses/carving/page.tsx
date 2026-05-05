export default function CarvingCoursePage() {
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

      {/* Хлебные крошки */}
      <div className="px-6 py-4 max-w-6xl mx-auto">
        <p className="text-text-secondary text-sm">
          <a href="/" className="hover:text-gold transition-colors">Главная</a>
          <span className="mx-2">→</span>
          <a href="/courses" className="hover:text-gold transition-colors">Курсы</a>
          <span className="mx-2">→</span>
          <span className="text-gold">Резьба по кости и дереву</span>
        </p>
      </div>

      {/* Заголовок курса */}
      <section className="px-6 py-12 max-w-6xl mx-auto fade-in">
        <span className="text-aurora text-sm tracking-widest uppercase">Курс 2</span>
        <h1 className="font-heading text-5xl text-text-primary mt-2 mb-4">
          Резьба по кости и дереву
        </h1>
        <p className="text-text-secondary text-lg max-w-2xl mb-8">
          Традиционные орнаменты и техники резьбы народов Якутии.
          Символика узоров и инструменты мастера.
        </p>
        <div className="flex gap-6 text-text-secondary text-sm">
          <span>🎥 6 уроков</span>
          <span>⏱ ~3 часа</span>
          <span>📄 Материалы к каждому уроку</span>
        </div>
      </section>

      {/* Орнамент */}
      <div className="ornament" />

      {/* Уроки */}
      <section className="px-6 py-12 max-w-6xl mx-auto">
        <h2 className="font-heading text-3xl text-text-primary mb-8">
          Уроки курса
        </h2>

        <div className="flex flex-col gap-4">

          {/* Урок 1 */}
          <div className="bg-surface border border-border p-6 hover:border-gold transition-all group cursor-pointer">
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-4 items-start">
                <span className="text-gold font-heading text-2xl">01</span>
                <div>
                  <h3 className="font-heading text-xl text-text-primary group-hover:text-gold transition-colors mb-1">
                    История резьбы по кости
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Традиции косторезного искусства народов Якутии
                  </p>
                  <div className="flex gap-4 mt-3 text-text-secondary text-xs">
                    <span>🎥 Видео · 25 мин</span>
                    <span>📄 Конспект</span>
                  </div>
                </div>
              </div>
              <span className="text-gold text-sm shrink-0">Смотреть →</span>
            </div>
          </div>

          {/* Урок 2 */}
          <div className="bg-surface border border-border p-6 hover:border-gold transition-all group cursor-pointer">
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-4 items-start">
                <span className="text-gold font-heading text-2xl">02</span>
                <div>
                  <h3 className="font-heading text-xl text-text-primary group-hover:text-gold transition-colors mb-1">
                    Материалы и инструменты
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Мамонтовая кость, дерево и инструменты резчика
                  </p>
                  <div className="flex gap-4 mt-3 text-text-secondary text-xs">
                    <span>🎥 Видео · 20 мин</span>
                    <span>📄 Конспект</span>
                  </div>
                </div>
              </div>
              <span className="text-gold text-sm shrink-0">Смотреть →</span>
            </div>
          </div>

          {/* Урок 3 */}
          <div className="bg-surface border border-border p-6 hover:border-gold transition-all group cursor-pointer">
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-4 items-start">
                <span className="text-gold font-heading text-2xl">03</span>
                <div>
                  <h3 className="font-heading text-xl text-text-primary group-hover:text-gold transition-colors mb-1">
                    Традиционные орнаменты
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Символика и техники нанесения якутских узоров
                  </p>
                  <div className="flex gap-4 mt-3 text-text-secondary text-xs">
                    <span>🎥 Видео · 35 мин</span>
                    <span>📄 Конспект</span>
                  </div>
                </div>
              </div>
              <span className="text-gold text-sm shrink-0">Смотреть →</span>
            </div>
          </div>

          {/* Урок 4 */}
          <div className="bg-surface border border-border p-6 hover:border-gold transition-all group cursor-pointer">
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-4 items-start">
                <span className="text-gold font-heading text-2xl">04</span>
                <div>
                  <h3 className="font-heading text-xl text-text-primary group-hover:text-gold transition-colors mb-1">
                    Резьба по дереву
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Техники работы с деревом в якутской традиции
                  </p>
                  <div className="flex gap-4 mt-3 text-text-secondary text-xs">
                    <span>🎥 Видео · 30 мин</span>
                    <span>📄 Конспект</span>
                  </div>
                </div>
              </div>
              <span className="text-gold text-sm shrink-0">Смотреть →</span>
            </div>
          </div>

          {/* Урок 5 */}
          <div className="bg-surface border border-border p-6 hover:border-gold transition-all group cursor-pointer">
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-4 items-start">
                <span className="text-gold font-heading text-2xl">05</span>
                <div>
                  <h3 className="font-heading text-xl text-text-primary group-hover:text-gold transition-colors mb-1">
                    Сюжетная резьба
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Образы природы и мифологии Якутии в резьбе
                  </p>
                  <div className="flex gap-4 mt-3 text-text-secondary text-xs">
                    <span>🎥 Видео · 28 мин</span>
                    <span>📄 Конспект</span>
                  </div>
                </div>
              </div>
              <span className="text-gold text-sm shrink-0">Смотреть →</span>
            </div>
          </div>

          {/* Урок 6 */}
          <div className="bg-surface border border-border p-6 hover:border-gold transition-all group cursor-pointer">
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-4 items-start">
                <span className="text-gold font-heading text-2xl">06</span>
                <div>
                  <h3 className="font-heading text-xl text-text-primary group-hover:text-gold transition-colors mb-1">
                    Современные мастера резьбы
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Интервью с ведущими косторезами и резчиками Якутии
                  </p>
                  <div className="flex gap-4 mt-3 text-text-secondary text-xs">
                    <span>🎥 Видео · 40 мин</span>
                    <span>📄 Конспект</span>
                  </div>
                </div>
              </div>
              <span className="text-gold text-sm shrink-0">Смотреть →</span>
            </div>
          </div>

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
