export default function InstallSection() {
  const browsers = [
    {
      name: 'Google Chrome',
      icon: (
        <svg viewBox="0 0 24 24" className="w-10 h-10">
          <circle cx="12" cy="12" r="10" fill="#4285F4"/>
          <circle cx="12" cy="12" r="4" fill="white"/>
          <path d="M12 8 L20 8 A10 10 0 0 1 16 19 L12 12" fill="#34A853" opacity="0.8"/>
          <path d="M12 12 L16 19 A10 10 0 0 1 4 15 L12 12" fill="#FBBC05" opacity="0.8"/>
          <path d="M12 12 L4 15 A10 10 0 0 1 8 4 L12 8" fill="#EA4335" opacity="0.8"/>
        </svg>
      ),
      color: 'from-blue-500 to-blue-600',
    },
    {
      name: 'Firefox',
      icon: (
        <svg viewBox="0 0 24 24" className="w-10 h-10">
          <circle cx="12" cy="12" r="10" fill="#FF6611"/>
          <circle cx="12" cy="12" r="6" fill="#FF9500"/>
          <circle cx="12" cy="12" r="3" fill="#FFCC00"/>
        </svg>
      ),
      color: 'from-orange-500 to-red-500',
    },
    {
      name: 'Microsoft Edge',
      icon: (
        <svg viewBox="0 0 24 24" className="w-10 h-10">
          <circle cx="12" cy="12" r="10" fill="#0078D4"/>
          <path d="M8 16 Q12 8 18 10 Q16 16 12 16 Q10 16 8 16" fill="#50E6FF"/>
        </svg>
      ),
      color: 'from-cyan-500 to-blue-500',
    },
    {
      name: 'Opera',
      icon: (
        <svg viewBox="0 0 24 24" className="w-10 h-10">
          <circle cx="12" cy="12" r="10" fill="#FF1B2D"/>
          <ellipse cx="12" cy="12" rx="5" ry="8" fill="white" opacity="0.3"/>
        </svg>
      ),
      color: 'from-red-500 to-red-600',
    },
  ]

  const steps = [
    { num: '1', title: 'Выберите браузер', desc: 'FocusGuard доступен для всех популярных браузеров' },
    { num: '2', title: 'Установите расширение', desc: 'Один клик — и расширение уже в вашем браузере' },
    { num: '3', title: 'Настройте правила', desc: 'Добавьте сайты в список блокировки и настройте расписание' },
    { num: '4', title: 'Наслаждайтесь фокусом', desc: 'Расширение автоматически защитит вас от отвлечений' },
  ]

  return (
    <section id="install" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Установка за 30 секунд
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Выберите ваш браузер и начните повышать продуктивность прямо сейчас
          </p>
        </div>

        {/* Browser buttons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-20">
          {browsers.map((browser, i) => (
            <button
              key={i}
              className="group p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex flex-col items-center gap-3">
                {browser.icon}
                <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                  {browser.name}
                </span>
                <span className={`text-xs px-3 py-1 rounded-full bg-gradient-to-r ${browser.color} text-white`}>
                  Установить
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Steps */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-10">Как это работает</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={i} className="relative">
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-full flex items-center justify-center text-xl font-bold">
                    {step.num}
                  </div>
                  <h4 className="font-semibold mb-2">{step.title}</h4>
                  <p className="text-sm text-gray-400">{step.desc}</p>
                </div>
                {i < 3 && (
                  <div className="hidden md:block absolute top-6 left-[60%] w-[80%] h-px bg-gradient-to-r from-violet-500/50 to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <div className="inline-block p-8 bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 rounded-3xl border border-white/10">
            <h3 className="text-2xl font-bold mb-3">Готовы повысить продуктивность?</h3>
            <p className="text-gray-400 mb-6">Присоединяйтесь к 50,000+ пользователям, которые уже фокусируются лучше</p>
            <button className="px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl font-semibold text-lg hover:from-violet-500 hover:to-fuchsia-500 transition-all shadow-2xl shadow-violet-500/30 hover:shadow-violet-500/50 hover:scale-105">
              Установить FocusGuard — Бесплатно
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
