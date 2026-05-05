export default function Home() {
  return (
    <main className="min-h-screen bg-background">

      {/* Шапка */}
      <header className="border-b border-border px-6 py-4 flex items-center justify-between">
        <div>
          <span className="font-heading text-2xl text-gold">САХА</span>
          <span className="font-heading text-2xl text-text-primary">МАСТЕР</span>
        </div>
        <nav className="hidden md:flex gap-8 text-text-secondary text-sm">
          <a href="#" className="hover:text-gold transition-colors">Курсы</a>
          <a href="#" className="hover:text-gold transition-colors">Статьи</a>
          <a href="#" className="hover:text-gold transition-colors">О проекте</a>
        </nav>
        <button className="border border-gold text-gold px-4 py-2 text-sm hover:bg-gold hover:text-background transition-all">
          Войти
        </button>
      </header>

      {/* Орнамент */}
      <div className="ornament" />

      {/* Hero секция */}
      <section className="px-6 py-24 max-w-4xl mx-auto text-center fade-in">
        <p className="text-aurora text-sm tracking-widest uppercase mb-4">
          Республика Саха (Якутия)
        </p>
        <h1 className="font-heading text-5xl md:text-7xl text-text-primary mb-6 leading-tight">
          Народные художественные промыслы
        </h1>
        <p className="text-text-secondary text-lg mb-10 max-w-2xl mx-auto">
          Изучайте традиционные ремёсла якутского народа — от ювелирного искусства 
          до резьбы по кости. Курсы, статьи и видео от мастеров Якутии.
        </p>
        <div className="flex gap-4 justify-center">
          <button className="bg-gold text-background px-8 py-3 font-medium hover:bg-opacity-90 transition-all">
            Начать обучение
          </button>
          <button className="border border-border text-text-primary px-8 py-3 hover:border-gold transition-all">
            Читать статьи
          </button>
        </div>
      </section>

      {/* Орнамент */}
      <div className="ornament" />

      {/* Курсы */}
      <section className="px-6 py-16 max-w-6xl mx-auto">
        <h2 className="font-heading text-3xl text-text-primary mb-2">Курсы</h2>
        <p className="text-text-secondary mb-10">Углублённое изучение промыслов</p>
        <div className="grid md:grid-cols-2 gap-6">

          {/* Карточка курса 1 */}
          <div className="bg-surface border border-border p-6 hover:border-gold transition-all group">
            <span className="text-aurora text-xs tracking-widest uppercase">Курс 1</span>
            <h3 className="font-heading text-2xl text-text-primary mt-2 mb-3 group-hover:text-gold transition-colors">
              Якутское ювелирное искусство
            </h3>
            <p className="text-text-secondary text-sm mb-6">
              История и техники создания традиционных украшений якутских мастеров
            </p>
            <div className="flex items-center justify-between">
              <span className="text-text-secondary text-xs">8 уроков</span>
              <button className="text-gold text-sm hover:underline">
                Перейти →
              </button>
            </div>
          </div>

          {/* Карточка курса 2 */}
          <div className="bg-surface border border-border p-6 hover:border-gold transition-all group">
            <span className="text-aurora text-xs tracking-widest uppercase">Курс 2</span>
            <h3 className="font-heading text-2xl text-text-primary mt-2 mb-3 group-hover:text-gold transition-colors">
              Резьба по кости и дереву
            </h3>
            <p className="text-text-secondary text-sm mb-6">
              Традиционные орнаменты и техники резьбы народов Якутии
            </p>
            <div className="flex items-center justify-between">
              <span className="text-text-secondary text-xs">6 уроков</span>
              <button className="text-gold text-sm hover:underline">
                Перейти →
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Орнамент */}
      <div className="ornament" />

      {/* Статьи */}
      <section className="px-6 py-16 max-w-6xl mx-auto">
        <h2 className="font-heading text-3xl text-text-primary mb-2">Статьи</h2>
        <p className="text-text-secondary mb-10">Истории и знания о промыслах</p>
        <div className="grid md:grid-cols-3 gap-6">

          {/* Карточка статьи 1 */}
          <div className="border-t border-border pt-6 hover:border-gold transition-all group cursor-pointer">
            <span className="text-aurora text-xs tracking-widest uppercase">Ювелирное дело</span>
            <h3 className="font-heading text-xl text-text-primary mt-2 mb-3 group-hover:text-gold transition-colors">
              История якутских украшений
            </h3>
            <p className="text-text-secondary text-sm">
              Как формировалась традиция украшений в культуре саха
            </p>
          </div>

          {/* Карточка статьи 2 */}
          <div className="border-t border-border pt-6 hover:border-gold transition-all group cursor-pointer">
            <span className="text-aurora text-xs tracking-widest uppercase">Резьба</span>
            <h3 className="font-heading text-xl text-text-primary mt-2 mb-3 group-hover:text-gold transition-colors">
              Орнаменты народа саха
            </h3>
            <p className="text-text-secondary text-sm">
              Символика и значение традиционных узоров в якутском искусстве
            </p>
          </div>

          {/* Карточка статьи 3 */}
          <div className="border-t border-border pt-6 hover:border-gold transition-all group cursor-pointer">
            <span className="text-aurora text-xs tracking-widest uppercase">Керамика</span>
            <h3 className="font-heading text-xl text-text-primary mt-2 mb-3 group-hover:text-gold transition-colors">
              Гончарное искусство Якутии
            </h3>
            <p className="text-text-secondary text-sm">
              Древние техники и современные мастера керамики
            </p>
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
