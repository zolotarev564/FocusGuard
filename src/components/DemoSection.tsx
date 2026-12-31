import { useState, useEffect } from 'react'

export default function DemoSection() {
  const [activeTab, setActiveTab] = useState<'popup' | 'stats' | 'settings'>('popup')
  const [timerRunning, setTimerRunning] = useState(false)
  const [timerSeconds, setTimerSeconds] = useState(25 * 60)
  const [blockedCount, setBlockedCount] = useState(47)

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>
    if (timerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds(s => s - 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [timerRunning, timerSeconds])

  const formatTime = (s: number) => {
    const min = Math.floor(s / 60)
    const sec = s % 60
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`
  }

  const stats = [
    { day: 'Пн', blocked: 12, focused: 4.5 },
    { day: 'Вт', blocked: 8, focused: 5.2 },
    { day: 'Ср', blocked: 15, focused: 3.8 },
    { day: 'Чт', blocked: 6, focused: 6.1 },
    { day: 'Пт', blocked: 11, focused: 4.9 },
    { day: 'Сб', blocked: 3, focused: 2.1 },
    { day: 'Вс', blocked: 2, focused: 1.5 },
  ]

  const maxBlocked = Math.max(...stats.map(s => s.blocked))

  return (
    <section id="demo" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Интерактивное демо
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Попробуйте расширение прямо сейчас — переключайтесь между вкладками
          </p>
        </div>

        {/* Browser popup mockup */}
        <div className="max-w-md mx-auto">
          <div className="bg-slate-800/90 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden shadow-2xl shadow-violet-500/10">
            {/* Popup header */}
            <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span className="font-bold text-white">FocusGuard</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className={`w-2 h-2 rounded-full ${timerRunning ? 'bg-green-400 animate-pulse' : 'bg-gray-400'}`}></div>
                  <span className="text-xs text-white/80">{timerRunning ? 'Активен' : 'Пауза'}</span>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-white/10">
              <button
                onClick={() => setActiveTab('popup')}
                className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${activeTab === 'popup' ? 'text-violet-400 border-b-2 border-violet-400' : 'text-gray-400 hover:text-white'}`}
              >
                Главная
              </button>
              <button
                onClick={() => setActiveTab('stats')}
                className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${activeTab === 'stats' ? 'text-violet-400 border-b-2 border-violet-400' : 'text-gray-400 hover:text-white'}`}
              >
                Статистика
              </button>
              <button
                onClick={() => setActiveTab('settings')}
                className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${activeTab === 'settings' ? 'text-violet-400 border-b-2 border-violet-400' : 'text-gray-400 hover:text-white'}`}
              >
                Настройки
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {activeTab === 'popup' && (
                <div className="space-y-6">
                  {/* Timer */}
                  <div className="text-center">
                    <div className="text-5xl font-mono font-bold text-white mb-4">
                      {formatTime(timerSeconds)}
                    </div>
                    <div className="flex gap-2 justify-center">
                      <button
                        onClick={() => setTimerRunning(!timerRunning)}
                        className={`px-6 py-2 rounded-lg font-medium transition-all ${timerRunning ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'}`}
                      >
                        {timerRunning ? '⏸ Пауза' : '▶ Старт'}
                      </button>
                      <button
                        onClick={() => { setTimerSeconds(25 * 60); setTimerRunning(false) }}
                        className="px-4 py-2 rounded-lg font-medium bg-white/10 text-gray-300 hover:bg-white/20 transition-all"
                      >
                        ↺ Сброс
                      </button>
                    </div>
                  </div>

                  {/* Stats summary */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/5 rounded-xl p-4 text-center">
                      <div className="text-2xl font-bold text-violet-400">{blockedCount}</div>
                      <div className="text-xs text-gray-400 mt-1">Отвлечений предотвращено</div>
                    </div>
                    <div className="bg-white/5 rounded-xl p-4 text-center">
                      <div className="text-2xl font-bold text-fuchsia-400">3.5ч</div>
                      <div className="text-xs text-gray-400 mt-1">Время фокуса сегодня</div>
                    </div>
                  </div>

                  {/* Current status */}
                  <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-green-400">Защита активна</div>
                      <div className="text-xs text-gray-400">15 сайтов заблокировано</div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'stats' && (
                <div className="space-y-4">
                  <h4 className="text-sm font-medium text-gray-400">Заблокировано за неделю</h4>
                  <div className="flex items-end gap-2 h-32">
                    {stats.map((stat, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <div
                          className="w-full bg-gradient-to-t from-violet-600 to-fuchsia-500 rounded-t-md transition-all duration-500"
                          style={{ height: `${(stat.blocked / maxBlocked) * 100}%` }}
                        ></div>
                        <span className="text-xs text-gray-400">{stat.day}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-white/5 rounded-xl p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Всего за неделю</span>
                      <span className="text-sm font-bold text-white">{stats.reduce((a, b) => a + b.blocked, 0)} блокировок</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Время фокуса</span>
                      <span className="text-sm font-bold text-white">{stats.reduce((a, b) => a + b.focused, 0).toFixed(1)} часов</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Лучший день</span>
                      <span className="text-sm font-bold text-green-400">Четверг</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                    <div className="flex items-center gap-3">
                      <span className="text-lg">🌐</span>
                      <div>
                        <div className="text-sm font-medium">Рабочий режим</div>
                        <div className="text-xs text-gray-400">Пн-Пт, 9:00-18:00</div>
                      </div>
                    </div>
                    <div className="w-10 h-6 bg-violet-500 rounded-full relative cursor-pointer">
                      <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                    <div className="flex items-center gap-3">
                      <span className="text-lg">📱</span>
                      <div>
                        <div className="text-sm font-medium">Социальные сети</div>
                        <div className="text-xs text-gray-400">8 сайтов</div>
                      </div>
                    </div>
                    <div className="w-10 h-6 bg-violet-500 rounded-full relative cursor-pointer">
                      <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                    <div className="flex items-center gap-3">
                      <span className="text-lg">🎮</span>
                      <div>
                        <div className="text-sm font-medium">Развлечения</div>
                        <div className="text-xs text-gray-400">12 сайтов</div>
                      </div>
                    </div>
                    <div className="w-10 h-6 bg-violet-500 rounded-full relative cursor-pointer">
                      <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                    <div className="flex items-center gap-3">
                      <span className="text-lg">🔔</span>
                      <div>
                        <div className="text-sm font-medium">Уведомления</div>
                        <div className="text-xs text-gray-400">Перерывы каждые 25 мин</div>
                      </div>
                    </div>
                    <div className="w-10 h-6 bg-gray-600 rounded-full relative cursor-pointer">
                      <div className="w-4 h-4 bg-white rounded-full absolute left-1 top-1"></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
