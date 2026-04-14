import { MapPin, Car, Hotel, Phone } from 'lucide-react'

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
    icon: MapPin,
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
    <div className="w-full">
      {/* Header */}
      <section className="bg-blue-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <MapPin className="w-12 h-12 mx-auto mb-4 opacity-80" />
          <h1 className="text-4xl font-bold mb-4">游览攻略</h1>
          <p className="text-blue-100 text-lg">
            为您的太平寨之旅提供完整指南
          </p>
        </div>
      </section>

      {/* Routes */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title">推荐路线</h2>
          <div className="space-y-4">
            {routeData.map((route, index) => (
              <div key={index} className="card p-6">
                <h3 className="font-bold text-lg text-gray-800 mb-3">{route.name}</h3>
                <div className="flex flex-wrap gap-2">
                  {route.spots.map((spot, i) => (
                    <span key={i} className="inline-flex items-center gap-1 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm">
                      <MapPin className="w-3 h-3" />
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
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title">实用信息</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.values(guideData).map((item, index) => (
              <div key={index} className="card p-6">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg text-gray-800 mb-3">{item.title}</h3>
                <ul className="space-y-2">
                  {item.content.map((text, i) => (
                    <li key={i} className="text-gray-600 text-sm flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 flex-shrink-0" />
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
          <h2 className="section-title">联系方式</h2>
          <div className="bg-blue-50 rounded-xl p-8">
            <Phone className="w-10 h-10 text-blue-600 mx-auto mb-4" />
            <p className="text-gray-600">
              如有疑问，请联系太平寨游客服务中心
            </p>
            <p className="text-2xl font-bold text-blue-600 mt-4">
              400-XXX-XXXX
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Guide
