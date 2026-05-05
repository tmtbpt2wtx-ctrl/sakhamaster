export default function JewelryHistoryPage() {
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

      {/* Хлебные крошки */}
      <div className="px-6 py-4 max-w-4xl mx-auto">
        <p className="text-text-secondary text-sm">
          <a href="/" className="hover:text-gold transition-colors">Главная</a>
          <span className="mx-2">→</span>
          <a href="/articles" className="hover:text-gold transition-colors">Статьи</a>
          <span className="mx-2">→</span>
          <span className="text-gold">История якутских украшений</span>
        </p>
      </div>

      {/* Статья */}
      <article className="px-6 py-12 max-w-4xl mx-auto fade-in">

        {/* Заголовок */}
        <div className="mb-12">
          <span className="text-aurora text-xs tracking-widest uppercase">История · Ювелирное дело</span>
          <h1 className="font-heading text-5xl text-text-primary mt-4 mb-6 leading-tight">
            История якутских украшений
          </h1>
          <div className="flex gap-6 text-text-secondary text-sm mb-8">
            <span>10 мин чтения</span>
            <span>Апрель 2025</span>
          </div>
          <div className="ornament" />
        </div>

        {/* Текст статьи */}
        <div className="prose prose-lg max-w-none">

          <p className="text-text-primary text-lg leading-relaxed mb-8">
            Ювелирное искусство народа саха — одно из наиболее самобытных явлений 
            в культуре народов Севера. На протяжении столетий якутские мастера 
            создавали украшения, отражающие мировоззрение, верования и эстетические 
            идеалы своего народа.
          </p>

          <h2 className="font-heading text-3xl text-text-primary mb-4 mt-12">
            Истоки традиции
          </h2>
          <div className="ornament mb-6" />
          <p className="text-text-secondary text-lg leading-relaxed mb-6">
            История якутского ювелирного искусства уходит корнями в глубокую древность. 
            Археологические находки свидетельствуют о том, что предки якутов владели 
            техниками обработки металла ещё в период своего проживания в южных степях. 
            Переселившись на север, они принесли с собой эти знания и адаптировали их 
            к новым условиям жизни.
          </p>
          <p className="text-text-secondary text-lg leading-relaxed mb-6">
            Особую роль в развитии ювелирного дела сыграло богатство якутской земли 
            серебром и золотом. Эти металлы стали основными материалами для создания 
            украшений, символизируя связь человека с небесными силами.
          </p>

          <h2 className="font-heading text-3xl text-text-primary mb-4 mt-12">
            Символика украшений
          </h2>
          <div className="ornament mb-6" />
          <p className="text-text-secondary text-lg leading-relaxed mb-6">
            Каждое якутское украшение несло глубокий смысл. Серебро считалось 
            священным металлом, обладающим защитными свойствами. Украшения выполняли 
            не только эстетическую, но и обережную функцию — защищали владельца 
            от злых духов и болезней.
          </p>
          <p className="text-text-secondary text-lg leading-relaxed mb-6">
            Традиционные орнаменты на украшениях изображали природные явления — 
            солнце, луну, звёзды, животных. Особое место занимал образ коня — 
            символа благополучия и достатка в культуре саха.
          </p>

          <h2 className="font-heading text-3xl text-text-primary mb-4 mt-12">
            Традиционные украшения
          </h2>
          <div className="ornament mb-6" />
          <p className="text-text-secondary text-lg leading-relaxed mb-6">
            Женский ювелирный убор якутянки был чрезвычайно богат и разнообразен. 
            Центральное место занимал илин кэбиhэр — нагрудное украшение, 
            передававшееся из поколения в поколение. Оно символизировало 
            принадлежность к роду и семейное благополучие.
          </p>
          <p className="text-text-secondary text-lg leading-relaxed mb-6">
            Не менее важным была бастына — головное украшение невесты. 
            Создание такого украшения требовало от мастера высочайшего мастерства 
            и глубокого знания традиций.
          </p>

          <h2 className="font-heading text-3xl text-text-primary mb-4 mt-12">
            Современное наследие
          </h2>
          <div className="ornament mb-6" />
          <p className="text-text-secondary text-lg leading-relaxed mb-8">
            Сегодня якутское ювелирное искусство переживает подлинное возрождение. 
            Молодые мастера изучают традиционные техники и создают украшения, 
            сочетающие древние орнаменты с современными формами. 
            Якутские украшения получают признание на международных выставках 
            и становятся частью мирового культурного наследия.
          </p>
        </div>

        {/* Орнамент */}
        <div className="ornament my-12" />

        {/* Навигация между статьями */}
        <div className="flex justify-between items-center">
          <a href="/articles" className="text-text-secondary hover:text-gold transition-colors text-sm">
            ← Все статьи
          </a>
          <a href="/articles/silver-craft" className="text-gold hover:underline text-sm">
            Серебряное дело Якутии →
          </a>
        </div>

      </article>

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
