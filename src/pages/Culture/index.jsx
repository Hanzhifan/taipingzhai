import { Utensils, Scissors, Gift } from 'lucide-react'

const cultureData = [
  {
    icon: Utensils,
    title: '传统美食',
    items: ['太平寨特色农家菜', '手工制作的糕点', '山珍野菜'],
    description: '传承百年的传统烹饪技艺',
  },
  {
    icon: Scissors,
    title: '手工艺',
    items: ['传统编织', '木雕工艺', '民间刺绣'],
    description: '精湛的手工技艺代代相传',
  },
  {
    icon: Gift,
    title: '土特产',
    items: ['太平寨茶叶', '山珍干货', '手工果脯'],
    description: '来自大山的馈赠',
  },
]

function Culture() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-orange-500 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Utensils className="w-12 h-12 mx-auto mb-4 opacity-80" />
          <h1 className="text-4xl font-bold mb-4">文化特色</h1>
          <p className="text-orange-100 text-lg">
            探索太平寨的民俗文化与美食
          </p>
        </div>
      </section>

      {/* Culture Sections */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto space-y-16">
          {cultureData.map((section, index) => (
            <div key={index} className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : ''} gap-8 items-center`}>
              <div className="flex-1">
                <div className="bg-orange-50 rounded-2xl p-8">
                  <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                    <section.icon className="w-8 h-8 text-orange-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">{section.title}</h2>
                  <p className="text-gray-600 mb-4">{section.description}</p>
                  <ul className="space-y-2">
                    {section.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-700">
                        <span className="w-2 h-2 bg-orange-400 rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="flex-1">
                <img
                  src={`https://picsum.photos/600/400?random=${index + 10}`}
                  alt={section.title}
                  className="w-full h-72 object-cover rounded-2xl shadow-lg"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Festivals */}
      <section className="py-16 px-4 bg-orange-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title">传统节日</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {['春节', '中秋节', '重阳节', '农忙时节'].map((festival, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-md">
                <h3 className="font-bold text-lg text-gray-800">{festival}</h3>
                <p className="text-gray-500 text-sm mt-2">
                  村民们会举行丰富多彩的庆祝活动，传承传统文化。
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
