import { BookOpen, User } from 'lucide-react'

const timelineData = [
  {
    year: '明朝',
    title: '太平寨建村',
    description: '太平寨始建于明朝年间，因地形险要而得名。村中先民看中此地山清水秀、地理位置优越，遂在此定居。',
  },
  {
    year: '清朝',
    title: '繁荣发展',
    description: '清朝时期，太平寨成为当地重要的商贸集散地，人口逐渐增多，建筑规模不断扩大。',
  },
  {
    year: '民国',
    title: '革命根据地',
    description: '民国时期，太平寨成为革命根据地，涌现出多位革命先烈，为民族解放事业做出了贡献。',
  },
  {
    year: '当代',
    title: '美丽乡村',
    description: '如今太平寨建设成为美丽乡村，传承历史文化，保护古建筑，发展乡村旅游。',
  },
]

const famousFigures = [
  { name: '李氏先贤', desc: '清末民初著名乡绅，乐善好施，主持修缮村中多条道路，深受村民敬仰。' },
  { name: '王氏族老', desc: '民国时期革命先烈，组织村民支援前线，为太平寨的解放事业做出了重要贡献。' },
]

function History() {
  return (
    <div className="w-full bg-rice-paper min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-b from-ink-700 to-ink-800 text-white py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-x-8 top-4 bottom-4 border border-parchment-400/20 rounded-lg" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-0.5 bg-gradient-to-r from-transparent via-vermilion-500 to-transparent" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <BookOpen className="w-14 h-14 mx-auto mb-6 text-parchment-300 opacity-70" />
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-parchment-400/50" />
            <span className="text-parchment-300 text-sm tracking-[0.3em]">村史馆</span>
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-parchment-400/50" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 tracking-widest">历史沿革</h1>
          <p className="text-parchment-300 text-lg tracking-wide">了解太平寨的历史沿革与文化传承</p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="classical-divider">
            <span>历史长河</span>
          </div>

          <div className="relative mt-12">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-ink-300 transform md:-translate-x-1/2" />

            <div className="space-y-12">
              {timelineData.map((item, index) => (
                <div
                  key={index}
                  className={`relative flex items-start gap-6 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-vermilion-500 rounded-full transform md:-translate-x-1/2 z-10 border-2 border-white shadow" />

                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <div className="classical-card p-6">
                      <span className="inline-block px-4 py-1.5 bg-vermilion-50 text-vermilion-600 text-sm font-medium rounded border border-vermilion-200 mb-3 tracking-wider">
                        {item.year}
                      </span>
                      <h3 className="font-serif text-xl text-ink-800 mb-2 tracking-wider">{item.title}</h3>
                      <p className="text-ink-500 leading-relaxed text-sm">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Famous Figures */}
      <section className="py-16 px-4 bg-ink-800/50">
        <div className="max-w-4xl mx-auto">
          <div className="classical-divider">
            <span>历史名人</span>
          </div>

          <p className="text-center text-ink-500 mb-10 tracking-wide">
            太平寨历史悠久，人才辈出。许多先贤为村庄的发展做出了重要贡献。
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            {famousFigures.map((figure, i) => (
              <div key={i} className="classical-card p-6 flex items-start gap-5">
                <div className="w-16 h-16 bg-ink-100 rounded-full flex items-center justify-center flex-shrink-0 border border-ink-200">
                  <User className="w-8 h-8 text-ink-500" />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-ink-800 mb-2 tracking-wider">{figure.name}</h3>
                  <p className="text-ink-500 text-sm leading-relaxed">{figure.desc}</p>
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
