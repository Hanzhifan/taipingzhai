import { BookOpen } from 'lucide-react'

const timelineData = [
  {
    year: '明朝',
    title: '太平寨建村',
    description: '太平寨始建于明朝年间，因地形险要而得名。',
  },
  {
    year: '清朝',
    title: '繁荣发展',
    description: '清朝时期，太平寨成为当地重要的商贸集散地。',
  },
  {
    year: '民国',
    title: '革命根据地',
    description: '民国时期，太平寨成为革命根据地，涌现出多位革命先烈。',
  },
  {
    year: '当代',
    title: '美丽乡村',
    description: '如今太平寨建设成为美丽乡村，传承历史文化。',
  },
]

function History() {
  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-primary-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-80" />
          <h1 className="text-4xl font-bold mb-4">村史馆</h1>
          <p className="text-primary-100 text-lg">
            了解太平寨的历史沿革与文化传承
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="section-title">历史沿革</h2>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary-200 transform md:-translate-x-1/2" />

            <div className="space-y-8">
              {timelineData.map((item, index) => (
                <div
                  key={index}
                  className={`relative flex items-start gap-6 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary-600 rounded-full transform md:-translate-x-1/2 z-10" />

                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <div className="bg-white rounded-xl shadow-md p-6">
                      <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-sm font-semibold rounded-full mb-2">
                        {item.year}
                      </span>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Famous Figures */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title">历史名人</h2>
          <p className="text-center text-gray-600 mb-8">
            太平寨历史悠久，人才辈出。许多先贤为村庄的发展做出了重要贡献。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {['李氏先贤', '王氏族老'].map((name, i) => (
              <div key={i} className="card p-6 flex items-start gap-4">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">👤</span>
                </div>
                <div>
                  <h3 className="font-bold text-lg">{name}</h3>
                  <p className="text-gray-500 text-sm mt-1">
                    为太平寨的发展做出了重要贡献，深受村民敬仰。
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default History
