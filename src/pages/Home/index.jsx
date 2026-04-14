import { Link } from 'react-router-dom'
import { ArrowRight, Mountain, BookOpen, Image, Utensils } from 'lucide-react'

const features = [
  {
    icon: BookOpen,
    title: '村史馆',
    description: '了解太平寨的历史沿革与文化传承',
    path: '/history',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: Image,
    title: '风景展示',
    description: '欣赏太平寨的自然风光',
    path: '/scenery',
    color: 'bg-green-50 text-green-600',
  },
  {
    icon: Utensils,
    title: '文化特色',
    description: '探索当地的民俗文化与美食',
    path: '/culture',
    color: 'bg-orange-50 text-orange-600',
  },
]

function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[70vh] bg-gradient-to-br from-primary-700 to-primary-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-[url('https://picsum.photos/1920/1080?random=100')] bg-cover bg-center" />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">太平寨</h1>
          <p className="text-xl md:text-2xl opacity-90 mb-8 max-w-2xl mx-auto">
            一个拥有悠久历史与美丽风景的乡村
          </p>
          <Link
            to="/scenery"
            className="inline-flex items-center gap-2 bg-white text-primary-700 px-6 py-3 rounded-full font-semibold hover:bg-primary-50 transition-colors"
          >
            开始探索 <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-gray-50 to-transparent" />
      </section>

      {/* Introduction */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="section-title">走进太平寨</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            太平寨位于群山环绕之中，这里山清水秀，人杰地灵。我们诚挚邀请您来感受这片土地的独特魅力，
            体验乡村生活的宁静与美好。
          </p>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title">探索内容</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Link
                key={feature.path}
                to={feature.path}
                className="card p-6 hover:scale-105 transition-transform"
              >
                <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center mb-4`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-500">{feature.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <Mountain className="w-12 h-12 mx-auto mb-4 opacity-80" />
          <h2 className="text-3xl font-bold mb-4">准备好了吗？</h2>
          <p className="text-primary-100 mb-8">
            开启您的太平寨之旅，探索这片美丽的土地
          </p>
          <Link
            to="/guide"
            className="inline-flex items-center gap-2 bg-white text-primary-600 px-6 py-3 rounded-full font-semibold hover:bg-primary-50 transition-colors"
          >
            查看游览攻略 <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
