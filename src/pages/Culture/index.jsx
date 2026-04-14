import { Utensils, Scissors, Gift, Leaf } from 'lucide-react'

const cultureData = [
  {
    icon: Utensils,
    title: '传统美食',
    items: ['太平寨特色农家菜', '手工制作的糕点', '山珍野菜'],
    description: '传承百年的传统烹饪技艺，选用当地新鲜食材，制作地道乡村美味。',
  },
  {
    icon: Scissors,
    title: '手工艺',
    items: ['传统编织', '木雕工艺', '民间刺绣'],
    description: '精湛的手工技艺代代相传，展现徽州人民的智慧与匠心。',
  },
  {
    icon: Gift,
    title: '土特产',
    items: ['太平寨茶叶', '山珍干货', '手工果脯'],
    description: '来自大山的馈赠，纯天然无污染，馈赠亲友的佳品。',
  },
]

const festivals = [
  { name: '春节', desc: '村民们贴春联、包饺子、拜年，举行舞龙舞狮等传统民俗活动。' },
  { name: '中秋节', desc: '赏月、吃月饼、猜灯谜，家家户户团圆共庆佳节。' },
  { name: '重阳节', desc: '登高望远、赏菊饮酒，传承尊老爱老的传统美德。' },
  { name: '农忙时节', desc: '村民们互相帮忙收割庄家，唱着山歌，洋溢着丰收的喜悦。' },
]

function Culture() {
  return (
    <div className="w-full bg-rice-paper min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-b from-vermilion-800 to-vermilion-900 text-white py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-x-8 top-4 bottom-4 border border-parchment-400/20 rounded-lg" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-0.5 bg-gradient-to-r from-transparent via-parchment-400 to-transparent" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Utensils className="w-14 h-14 mx-auto mb-6 text-parchment-300 opacity-70" />
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-parchment-400/50" />
            <span className="text-parchment-300 text-sm tracking-[0.3em]">文化特色</span>
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-parchment-400/50" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 tracking-widest">民俗文化</h1>
          <p className="text-parchment-200 text-lg tracking-wide">探索太平寨的民俗文化与美食</p>
        </div>
      </section>

      {/* Culture Sections */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto space-y-20">
          {cultureData.map((section, index) => (
            <div
              key={index}
              className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : ''} gap-10 items-center`}
            >
              <div className="flex-1">
                <div className="classical-card p-8 h-full">
                  <div className="w-16 h-16 bg-parchment-100 rounded-xl flex items-center justify-center mb-6 border border-parchment-300">
                    <section.icon className="w-8 h-8 text-vermilion-600" />
                  </div>
                  <h2 className="font-serif text-2xl text-ink-800 mb-3 tracking-wider">{section.title}</h2>
                  <p className="text-ink-500 mb-6 leading-relaxed">{section.description}</p>
                  <ul className="space-y-3">
                    {section.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-ink-600">
                        <div className="w-1.5 h-1.5 bg-vermilion-500 rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="flex-1">
                <div className="relative">
                  <div className="absolute -inset-4 border border-parchment-300/50 rounded-lg transform rotate-2" />
                  <img
                    src={`https://images.unsplash.com/photo-${index === 0 ? '1507003211169-0a1dd7228f2d' : index === 1 ? '1516594793197-1e14ac5e1f2f' : '1506905925346-21bda4d32df4'}?w=600&q=80`}
                    alt={section.title}
                    className="w-full h-72 object-cover rounded-lg shadow-classical relative z-10"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Festivals */}
      <section className="py-16 px-4 bg-ink-800/50">
        <div className="max-w-4xl mx-auto">
          <div className="classical-divider">
            <span>传统节日</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
            {festivals.map((festival, i) => (
              <div key={i} className="classical-card p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Leaf className="w-5 h-5 text-vermilion-500" />
                  <h3 className="font-serif text-lg text-ink-800 tracking-wider">{festival.name}</h3>
                </div>
                <p className="text-ink-500 text-sm leading-relaxed ml-8">
                  {festival.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Culture
