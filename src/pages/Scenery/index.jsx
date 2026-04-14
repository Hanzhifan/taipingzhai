import { useState } from 'react'
import { Image, X, ChevronLeft, ChevronRight, Mountain } from 'lucide-react'

const sceneryData = [
  { id: 1, title: '太平寨瀑布', description: '村口最大的瀑布，水声轰鸣，气势磅礴', image: 'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&q=80' },
  { id: 2, title: '古长城遗址', description: '历史遗迹，见证沧桑岁月变迁', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80' },
  { id: 3, title: '太平山顶', description: '登高望远，风景绝佳', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80' },
  { id: 4, title: '古树名木', description: '百年古树，郁郁葱葱', image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80' },
  { id: 5, title: '溪流峡谷', description: '清澈溪水穿流而过', image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80' },
  { id: 6, title: '梯田风光', description: '层层叠叠的田园美景', image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80' },
]

function Scenery() {
  const [selectedImage, setSelectedImage] = useState(null)

  const openLightbox = (item) => {
    setSelectedImage(item)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setSelectedImage(null)
    document.body.style.overflow = ''
  }

  const navigateImage = (direction) => {
    const currentIndex = sceneryData.findIndex(item => item.id === selectedImage.id)
    let newIndex
    if (direction === 'prev') {
      newIndex = currentIndex === 0 ? sceneryData.length - 1 : currentIndex - 1
    } else {
      newIndex = currentIndex === sceneryData.length - 1 ? 0 : currentIndex + 1
    }
    setSelectedImage(sceneryData[newIndex])
  }

  return (
    <div className="w-full bg-rice-paper min-h-screen">
      {/* Header - 古风标题区 */}
      <section className="bg-gradient-to-b from-ink-700 to-ink-800 text-white py-20 px-4 relative overflow-hidden">
        {/* 装饰边框 */}
        <div className="absolute inset-x-8 top-4 bottom-4 border border-parchment-400/20 rounded-lg" />

        {/* 顶部装饰 */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-0.5 bg-gradient-to-r from-transparent via-vermilion-500 to-transparent" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Mountain className="w-14 h-14 mx-auto mb-6 text-parchment-300 opacity-70" />

          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-parchment-400/50" />
            <span className="text-parchment-300 text-sm tracking-[0.3em]">风景展示</span>
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-parchment-400/50" />
          </div>

          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 tracking-widest">
            太平寨风光
          </h1>
          <p className="text-parchment-300 text-lg tracking-wide">
            欣赏太平寨的自然风光
          </p>
        </div>
      </section>

      {/* Gallery - 古风画廊 */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="classical-divider">
            <span>精选景点</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {sceneryData.map((item) => (
              <div
                key={item.id}
                className="classical-card cursor-pointer group overflow-hidden"
                onClick={() => openLightbox(item)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* 悬浮遮罩 */}
                  <div className="absolute inset-0 bg-ink-800/0 group-hover:bg-ink-800/40 transition-all duration-300 flex items-center justify-center">
                    <Image className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity transform scale-50 group-hover:scale-100" />
                  </div>
                  {/* 底部装饰 */}
                  <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-ink-800/60 to-transparent" />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-1 h-4 bg-vermilion-500 rounded" />
                    <h3 className="font-serif text-lg text-ink-800 tracking-wider">{item.title}</h3>
                  </div>
                  <p className="text-ink-500 text-sm leading-relaxed ml-3">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox - 古风灯箱 */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-ink-900/95 z-50 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          {/* 装饰边框 */}
          <div className="absolute inset-4 border border-parchment-400/20 rounded-lg pointer-events-none" />

          <button
            className="absolute top-6 right-6 text-parchment-300 hover:text-white transition-colors z-20"
            onClick={closeLightbox}
          >
            <X className="w-8 h-8" />
          </button>

          <button
            className="absolute left-6 text-parchment-300 hover:text-white transition-colors z-20"
            onClick={(e) => { e.stopPropagation(); navigateImage('prev'); }}
          >
            <ChevronLeft className="w-12 h-12" />
          </button>

          <div
            className="max-w-4xl max-h-[80vh] relative z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-w-full max-h-[65vh] object-contain rounded-lg shadow-classical-lg"
            />
            <div className="text-center text-white mt-6">
              <h3 className="font-serif text-2xl font-bold tracking-wider mb-2">{selectedImage.title}</h3>
              <p className="text-parchment-300">{selectedImage.description}</p>
            </div>
          </div>

          <button
            className="absolute right-6 text-parchment-300 hover:text-white transition-colors z-20"
            onClick={(e) => { e.stopPropagation(); navigateImage('next'); }}
          >
            <ChevronRight className="w-12 h-12" />
          </button>

          {/* 底部装饰 */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {sceneryData.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  sceneryData[index].id === selectedImage.id ? 'bg-vermilion-500' : 'bg-parchment-400/50'
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Scenery
