import { MapPin, Car, Hotel, Phone, Compass, Sun } from 'lucide-react'

const guideData = {
  transportation: {
    title: '交通指南',
    icon: Car,
    content: [
      '自驾：导航至"太平寨村"即可到达',
      '公交：县城汽车站有直达太平寨的班车',
      '最佳出行时间：春秋季节',
    ],
  },
  accommodation: {
    title: '住宿推荐',
    icon: Hotel,
    content: [
      '太平寨农家乐 - 体验原生态乡村生活',
      '山顶民宿 - 可观日出日落',
      '建议提前预订，特别是在节假日期间',
    ],
  },
  tips: {
    title: '游览贴士',
    icon: Compass,
    content: [
      '穿着舒适的徒步鞋',
      '带上防晒用品和驱蚊水',
      '尊重当地民俗习惯',
    ],
  },
}

const routeData = [
  { name: '半日游', spots: ['村口瀑布', '古村街道', '观景台'] },
  { name: '一日游', spots: ['村口瀑布', '古村街道', '古长城遗址', '太平山顶', '农家乐午餐'] },
  { name: '两日游', spots: ['村口瀑布', '古村街道', '古长城遗址', '太平山顶', '农家乐午餐', '星空露营', '日出观赏'] },
]

function Guide() {
  return (
    <div className="w-full bg-rice-paper min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-b from-jade-800 to-jade-900 text-white py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-x-8 top-4 bottom-4 border border-parchment-400/20 rounded-lg" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-0.5 bg-gradient-to-r from-transparent via-vermilion-500 to-transparent" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <MapPin className="w-14 h-14 mx-auto mb-6 text-parchment-300 opacity-70" />
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-parchment-400/50" />
            <span className="text-parchment-300 text-sm tracking-[0.3em]">游览攻略</span>
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-parchment-400/50" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 tracking-widest">游览指南</h1>
          <p className="text-parchment-200 text-lg tracking-wide">为您的太平寨之旅提供完整指南</p>
        </div>
      </section>

      {/* Routes */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="classical-divider">
            <span>推荐路线</span>
          </div>

          <div className="space-y-6 mt-10">
            {routeData.map((route, index) => (
              <div key={index} className="classical-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-vermilion-100 flex items-center justify-center">
                    <span className="text-vermilion-600 font-bold">{index + 1}</span>
                  </div>
                  <h3 className="font-serif text-lg text-ink-800 tracking-wider">{route.name}</h3>
                </div>
                <div className="flex flex-wrap gap-3 ml-11">
                  {route.spots.map((spot, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-parchment-50 text-ink-600 rounded-lg text-sm border border-parchment-200"
                    >
                      <MapPin className="w-3 h-3 text-vermilion-500" />
                      {spot}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Cards */}
      <section className="py-16 px-4 bg-ink-800/50">
        <div className="max-w-4xl mx-auto">
          <div className="classical-divider">
            <span>实用信息</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {Object.values(guideData).map((item, index) => (
              <div key={index} className="classical-card p-6">
                <div className="w-14 h-14 bg-vermilion-50 rounded-xl flex items-center justify-center mb-5 border border-vermilion-100">
                  <item.icon className="w-7 h-7 text-vermilion-600" />
                </div>
                <h3 className="font-serif text-lg text-ink-800 mb-4 tracking-wider">{item.title}</h3>
                <ul className="space-y-3">
                  {item.content.map((text, i) => (
                    <li key={i} className="text-ink-500 text-sm flex items-start gap-3">
                      <div className="w-1.5 h-1.5 bg-vermilion-400 rounded-full mt-1.5 flex-shrink-0" />
                      {text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="classical-divider">
            <span>联系方式</span>
          </div>

          <div className="classical-card p-10 mt-10">
            <div className="w-16 h-16 bg-vermilion-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-vermilion-100">
              <Phone className="w-8 h-8 text-vermilion-600" />
            </div>
            <p className="text-ink-500 mb-4 tracking-wide">如有疑问，请联系太平寨游客服务中心</p>
            <p className="text-3xl font-serif text-vermilion-600 mt-4 tracking-widest">400-XXX-XXXX</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Guide
