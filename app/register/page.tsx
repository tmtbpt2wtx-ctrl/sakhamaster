export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-background flex flex-col">

      {/* Шапка */}
      <header className="border-b border-border px-6 py-4 flex items-center justify-between">
        <a href="/">
          <span className="font-heading text-2xl text-gold">САХА</span>
          <span className="font-heading text-2xl text-text-primary">МАСТЕР</span>
        </a>
        <nav className="hidden md:flex gap-8 text-text-secondary text-sm">
          <a href="/courses" className="hover:text-gold transition-colors">Курсы</a>
          <a href="/articles" className="hover:text-gold transition-colors">Статьи</a>
          <a href="/about" className="hover:text-gold transition-colors">О проекте</a>
        </nav>
        <a href="/login" className="border border-gold text-gold px-4 py-2 text-sm hover:bg-gold hover:text-background transition-all">
          Войти
        </a>
      </header>

      {/* Орнамент */}
      <div className="ornament" />

      {/* Форма регистрации */}
      <section className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md fade-in">

          {/* Заголовок */}
          <div className="text-center mb-10">
            <p className="text-aurora text-sm tracking-widest uppercase mb-4">
              Присоединяйтесь
            </p>
            <h1 className="font-heading text-4xl text-text-primary mb-2">
              Регистрация
            </h1>
            <p className="text-text-secondary text-sm">
              Создайте аккаунт для доступа к курсам и статьям
            </p>
          </div>

          {/* Форма */}
          <div className="bg-surface border border-border p-8">

            <div className="flex flex-col gap-6">

              {/* Имя */}
              <div>
                <label className="text-text-secondary text-sm mb-2 block">
                  Имя
                </label>
                <input
                  type="text"
                  placeholder="Ваше имя"
                  className="w-full bg-background border border-border text-text-primary px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors placeholder:text-text-secondary"
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-text-secondary text-sm mb-2 block">
                  Электронная почта
                </label>
                <input
                  type="email"
                  placeholder="example@mail.ru"
                  className="w-full bg-background border border-border text-text-primary px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors placeholder:text-text-secondary"
                />
              </div>

              {/* Пароль */}
              <div>
                <label className="text-text-secondary text-sm mb-2 block">
                  Пароль
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-background border border-border text-text-primary px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors placeholder:text-text-secondary"
                />
              </div>

              {/* Подтверждение пароля */}
              <div>
                <label className="text-text-secondary text-sm mb-2 block">
                  Подтвердите пароль
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-background border border-border text-text-primary px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors placeholder:text-text-secondary"
                />
              </div>

              {/* Кнопка */}
              <button className="w-full bg-gold text-background py-3 font-medium hover:bg-opacity-90 transition-all mt-2">
                Зарегистрироваться
              </button>

              {/* Орнамент */}
              <div className="ornament" />

              {/* Ссылка на вход */}
              <p className="text-text-secondary text-sm text-center">
                Уже есть аккаунт?{' '}
                <a href="/login" className="text-gold hover:underline">
                  Войти
                </a>
              </p>

            </div>
          </div>

        </div>
      </section>

      {/* Футер */}
      <footer className="border-t border-border px-6 py-8">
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
