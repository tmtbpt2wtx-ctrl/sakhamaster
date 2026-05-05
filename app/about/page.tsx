export default function AboutPage() {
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
          <a href="/articles" className="hover:text-gold transition-colors">Статьи</a>
          <a href="/about" className="text-gold">О проекте</a>
        </nav>
        <button className="border border-gold text-gold px-4 py-2 text-sm hover:bg-gold hover:text-background transition-all">
          Войти
        </button>
      </header>

      {/* Орнамент */}
      <div className="ornament" />

      {/* Заголовок */}
      <section className="px-6 py-16 max-w-4xl mx-auto fade-in">
        <p className="text-aurora text-sm tracking-widest uppercase mb-4">
          О проекте
        </p>
        <h1 className="font-heading text-5xl text-text-primary mb-6">
          СахаМастер
        </h1>
        <p className="text-text-secondary text-lg max-w-2xl">
          Образовательный проект о народных художественных промыслах 
          Республики Саха (Якутия)
        </p>
      </section>

      {/* Орнамент */}
      <div className="ornament" />

      {/* О проекте */}
      <section className="px-6 py-16 max-w-4xl mx-auto">

        <div className="mb-16">
          <h2 className="font-heading text-3xl text-text-primary mb-4">
            Наша миссия
          </h2>
          <div className="ornament mb-6" />
          <p className="text-text-secondary text-lg leading-relaxed mb-6">
            СахаМастер — это образовательная платформа, созданная для сохранения 
            и популяризации народных художественных промыслов Республики Саха (Якутия). 
            Мы собираем знания мастеров, исследователей и хранителей традиций, 
            чтобы сделать их доступными для всех.
          </p>
          <p className="text-text-secondary text-lg leading-relaxed">
            Наша цель — передать уникальное культурное наследие якутского народа 
            новым поколениям и познакомить с ним людей по всему миру.
          </p>
        </div>

        {/* Орнамент */}
        <div className="ornament mb-16" />

        {/* Что мы предлагаем */}
        <div className="mb-16">
          <h2 className="font-heading text-3xl text-text-primary mb-8">
            Что есть на платформе
          </h2>
          <div className="grid md:grid-cols-3 gap-6">

            <div className="bg-surface border border-border p-6">
              <span className="text-3xl mb-4 block">🎥</span>
              <h3 className="font-heading text-xl text-gold mb-2">Курсы</h3>
              <p className="text-text-secondary text-sm">
                Видеокурсы от мастеров якутских промыслов с материалами 
                и конспектами к каждому уроку
              </p>
            </div>

            <div className="bg-surface border border-border p-6">
              <span className="text-3xl mb-4 block">📄</span>
              <h3 className="font-heading text-xl text-gold mb-2">Статьи</h3>
              <p className="text-text-secondary text-sm">
                Исследования, истории и знания о традициях и технике 
                народных промыслов Якутии
              </p>
            </div>

            <div className="bg-surface border border-border p-6">
              <span className="text-3xl mb-4 block">🎓</span>
              <h3 className="font-heading text-xl text-gold mb-2">Знания</h3>
              <p className="text-text-secondary text-sm">
                Глубокое погружение в культуру и историю народных 
                художественных промыслов саха
              </p>
            </div>

          </div>
        </div>

        {/* Орнамент */}
        <div className="ornament mb-16" />

        {/* О авторе */}
        <div className="mb-16">
          <h2 className="font-heading text-3xl text-text-primary mb-4">
            Об авторе
          </h2>
          <div className="ornament mb-6" />
          <div className="bg-surface border border-border p-8">
            <p className="text-text-secondary text-lg leading-relaxed mb-4">
              Проект создан в рамках дипломной работы по теме народных 
              художественных промыслов Республики Саха (Якутия).
            </p>
            <p className="text-text-secondary text-lg leading-relaxed">
              Платформа объединяет материалы о традиционных ремёслах якутского народа — 
              ювелирном искусстве, резьбе по кости и дереву, гончарном деле 
              и других видах промыслов.
            </p>
          </div>
        </div>

        {/* Орнамент */}
        <div className="ornament mb-16" />

        {/* Промыслы */}
        <div className="mb-16">
          <h2 className="font-heading text-3xl text-text-primary mb-8">
            Промыслы которые мы изучаем
          </h2>
          <div className="grid md:grid-cols-2 gap-4">

            <div className="border-t border-border pt-4 hover:border-gold transition-all">
              <h3 className="font-heading text-xl text-text-primary mb-2">
                Ювелирное искусство
              </h3>
              <p className="text-text-secondary text-sm">
                Традиционные украшения из серебра и золота
              </p>
            </div>

            <div className="border-t border-border pt-4 hover:border-gold transition-all">
              <h3 className="font-heading text-xl text-text-primary mb-2">
                Резьба по кости
              </h3>
              <p className="text-text-secondary text-sm">
                Косторезное искусство из мамонтовой кости
              </p>
            </div>

            <div className="border-t border-border pt-4 hover:border-gold transition-all">
              <h3 className="font-heading text-xl text-text-primary mb-2">
                Резьба по дереву
              </h3>
              <p className="text-text-secondary text-sm">
                Традиционные орнаменты и узоры на дереве
              </p>
            </div>

            <div className="border-t border-border pt-4 hover:border-gold transition-all">
              <h3 className="font-heading text-xl text-text-primary mb-2">
                Гончарное дело
              </h3>
              <p className="text-text-secondary text-sm">
                Керамика и гончарное искусство Якутии
              </p>
            </div>

            <div className="border-t border-border pt-4 hover:border-gold transition-all">
              <h3 className="font-heading text-xl text-text-primary mb-2">
                Шитьё из меха
              </h3>
              <p className="text-text-secondary text-sm">
                Традиционная якутская одежда и украшения из меха
              </p>
            </div>

            <div className="border-t border-border pt-4 hover:border-gold transition-all">
              <h3 className="font-heading text-xl text-text-primary mb-2">
                Берестяное дело
              </h3>
              <p className="text-text-secondary text-sm">
                Изделия из бересты в традиции народа саха
              </p>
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
