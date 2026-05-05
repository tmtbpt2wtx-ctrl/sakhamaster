export default function ArticlesPage() {
  return (
    <main className="min-h-screen bg-background">

      {/* Шапка */}
      <header className="border-b border-border px-6 py-4 flex items-center justify-between">
        <a href="/">
          <span className="font-heading text-2xl text-gold">САХА</span>
          <span className="font-heading text-2xl text-text-primary">МАСТЕР</span>
        </a>
        <nav className="hidden md:flex gap-8 text-text-secondary text-sm">
          <a href="/courses" className="hover:text-gold transition-colors">Курсы</a>
          <a href="/articles" className="text-gold">Статьи</a>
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
          Знания
        </p>
        <h1 className="font-heading text-5xl text-text-primary mb-4">
          Статьи
        </h1>
        <p className="text-text-secondary text-lg max-w-2xl">
          Истории, исследования и знания о народных промыслах Якутии
        </p>
      </section>

      {/* Орнамент */}
      <div className="ornament" />

      {/* Список статей */}
      <section className="px-6 py-16 max-w-6xl mx-auto">

        {/* Категория — Ювелирное дело */}
        <div className="mb-16">
          <h2 className="font-heading text-2xl text-gold mb-8">
            Ювелирное дело
          </h2>
          <div className="grid md:grid-cols-3 gap-6">

            <a href="/articles/jewelry-history" className="group border-t border-border pt-6 hover:border-gold transition-all cursor-pointer">
              <span className="text-aurora text-xs tracking-widest uppercase">История</span>
              <h3 className="font-heading text-xl text-text-primary mt-2 mb-3 group-hover:text-gold transition-colors">
                История якутских украшений
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                Как формировалась традиция украшений в культуре саха
              </p>
              <span className="text-text-secondary text-xs">10 мин чтения</span>
            </a>

            <a href="/articles/silver-craft" className="group border-t border-border pt-6 hover:border-gold transition-all cursor-pointer">
              <span className="text-aurora text-xs tracking-widest uppercase">Техники</span>
              <h3 className="font-heading text-xl text-text-primary mt-2 mb-3 group-hover:text-gold transition-colors">
                Серебряное дело Якутии
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                Традиционные техники обработки серебра якутскими мастерами
              </p>
              <span className="text-text-secondary text-xs">8 мин чтения</span>
            </a>

            <a href="/articles/ornaments" className="group border-t border-border pt-6 hover:border-gold transition-all cursor-pointer">
              <span className="text-aurora text-xs tracking-widest uppercase">Орнаменты</span>
              <h3 className="font-heading text-xl text-text-primary mt-2 mb-3 group-hover:text-gold transition-colors">
                Символика якутских узоров
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                Значение орнаментов в традиционных украшениях саха
              </p>
              <span className="text-text-secondary text-xs">12 мин чтения</span>
            </a>

            <a href="/articles/female-jewelry" className="group border-t border-border pt-6 hover:border-gold transition-all cursor-pointer">
              <span className="text-aurora text-xs tracking-widest uppercase">Традиции</span>
              <h3 className="font-heading text-xl text-text-primary mt-2 mb-3 group-hover:text-gold transition-colors">
                Женские украшения саха
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                Илин кэбиhэр, бастына и другие традиционные украшения
              </p>
              <span className="text-text-secondary text-xs">9 мин чтения</span>
            </a>

            <a href="/articles/masters-jewelry" className="group border-t border-border pt-6 hover:border-gold transition-all cursor-pointer">
              <span className="text-aurora text-xs tracking-widest uppercase">Мастера</span>
              <h3 className="font-heading text-xl text-text-primary mt-2 mb-3 group-hover:text-gold transition-colors">
                Современные ювелиры Якутии
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                Истории мастеров сохраняющих традиции ювелирного дела
              </p>
              <span className="text-text-secondary text-xs">11 мин чтения</span>
            </a>

          </div>
        </div>

        {/* Орнамент */}
        <div className="ornament mb-16" />

        {/* Категория — Резьба */}
        <div className="mb-16">
          <h2 className="font-heading text-2xl text-gold mb-8">
            Резьба по кости и дереву
          </h2>
          <div className="grid md:grid-cols-3 gap-6">

            <a href="/articles/bone-carving" className="group border-t border-border pt-6 hover:border-gold transition-all cursor-pointer">
              <span className="text-aurora text-xs tracking-widest uppercase">История</span>
              <h3 className="font-heading text-xl text-text-primary mt-2 mb-3 group-hover:text-gold transition-colors">
                Косторезное искусство Якутии
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                История и традиции резьбы по кости в культуре саха
              </p>
              <span className="text-text-secondary text-xs">10 мин чтения</span>
            </a>

            <a href="/articles/mammoth-ivory" className="group border-t border-border pt-6 hover:border-gold transition-all cursor-pointer">
              <span className="text-aurora text-xs tracking-widest uppercase">Материалы</span>
              <h3 className="font-heading text-xl text-text-primary mt-2 mb-3 group-hover:text-gold transition-colors">
                Мамонтовая кость
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                Уникальный материал якутских мастеров резьбы по кости
              </p>
              <span className="text-text-secondary text-xs">8 мин чтения</span>
            </a>

            <a href="/articles/wood-carving" className="group border-t border-border pt-6 hover:border-gold transition-all cursor-pointer">
              <span className="text-aurora text-xs tracking-widest uppercase">Техники</span>
              <h3 className="font-heading text-xl text-text-primary mt-2 mb-3 group-hover:text-gold transition-colors">
                Резьба по дереву
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                Традиционные техники деревянной резьбы народов Якутии
              </p>
              <span className="text-text-secondary text-xs">9 мин чтения</span>
            </a>

            <a href="/articles/carving-ornaments" className="group border-t border-border pt-6 hover:border-gold transition-all cursor-pointer">
              <span className="text-aurora text-xs tracking-widest uppercase">Орнаменты</span>
              <h3 className="font-heading text-xl text-text-primary mt-2 mb-3 group-hover:text-gold transition-colors">
                Орнаменты народа саха
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                Символика и значение традиционных узоров в резьбе
              </p>
              <span className="text-text-secondary text-xs">12 мин чтения</span>
            </a>

            <a href="/articles/masters-carving" className="group border-t border-border pt-6 hover:border-gold transition-all cursor-pointer">
              <span className="text-aurora text-xs tracking-widest uppercase">Мастера</span>
              <h3 className="font-heading text-xl text-text-primary mt-2 mb-3 group-hover:text-gold transition-colors">
                Мастера резьбы сегодня
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                Современные косторезы и резчики по дереву Якутии
              </p>
              <span className="text-text-secondary text-xs">10 мин чтения</span>
            </a>

          </div>
        </div>

        {/* Орнамент */}
        <div className="ornament mb-16" />

        {/* Категория — Общее */}
        <div className="mb-16">
          <h2 className="font-heading text-2xl text-gold mb-8">
            Промыслы Якутии
          </h2>
          <div className="grid md:grid-cols-3 gap-6">

            <a href="/articles/crafts-history" className="group border-t border-border pt-6 hover:border-gold transition-all cursor-pointer">
              <span className="text-aurora text-xs tracking-widest uppercase">История</span>
              <h3 className="font-heading text-xl text-text-primary mt-2 mb-3 group-hover:text-gold transition-colors">
                История промыслов Якутии
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                Обзор народных художественных промыслов республики
              </p>
              <span className="text-text-secondary text-xs">15 мин чтения</span>
            </a>

            <a href="/articles/ceramics" className="group border-t border-border pt-6 hover:border-gold transition-all cursor-pointer">
              <span className="text-aurora text-xs tracking-widest uppercase">Керамика</span>
              <h3 className="font-heading text-xl text-text-primary mt-2 mb-3 group-hover:text-gold transition-colors">
                Гончарное искусство Якутии
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                Древние техники и современные мастера керамики
              </p>
              <span className="text-text-secondary text-xs">8 мин чтения</span>
            </a>

            <a href="/articles/fur-craft" className="group border-t border-border pt-6 hover:border-gold transition-all cursor-pointer">
              <span className="text-aurora text-xs tracking-widest uppercase">Шитьё</span>
              <h3 className="font-heading text-xl text-text-primary mt-2 mb-3 group-hover:text-gold transition-colors">
                Традиционное шитьё из меха
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                Искусство создания якутской национальной одежды
              </p>
              <span className="text-text-secondary text-xs">10 мин чтения</span>
            </a>

            <a href="/articles/preservation" className="group border-t border-border pt-6 hover:border-gold transition-all cursor-pointer">
              <span className="text-aurora text-xs tracking-widest uppercase">Сохранение</span>
              <h3 className="font-heading text-xl text-text-primary mt-2 mb-3 group-hover:text-gold transition-colors">
                Сохранение традиций
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                Как сегодня сохраняют и передают традиции промыслов
              </p>
              <span className="text-text-secondary text-xs">11 мин чтения</span>
            </a>

            <a href="/articles/education" className="group border-t border-border pt-6 hover:border-gold transition-all cursor-pointer">
              <span className="text-aurora text-xs tracking-widest uppercase">Образование</span>
              <h3 className="font-heading text-xl text-text-primary mt-2 mb-3 group-hover:text-gold transition-colors">
                Обучение промыслам сегодня
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                Школы и центры обучения народным промыслам Якутии
              </p>
              <span className="text-text-secondary text-xs">9 мин чтения</span>
            </a>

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
