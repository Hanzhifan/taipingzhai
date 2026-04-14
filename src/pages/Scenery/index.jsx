import { useState } from 'react'
import { Image, X, ChevronLeft, ChevronRight } from 'lucide-react'

const sceneryData = [
  { id: 1, title: '太平寨瀑布', description: '村口最大的瀑布，水声轰鸣', image: 'https://picsum.photos/800/600?random=1' },
  { id: 2, title: '古长城遗址', description: '历史遗迹，见证沧桑', image: 'https://picsum.photos/800/600?random=2' },
  { id: 3, title: '太平山顶', description: '登高望远，风景绝佳', image: 'https://picsum.photos/800/600?random=3' },
  { id: 4, title: '古树名木', description: '百年古树，郁郁葱葱', image: 'https://picsum.photos/800/600?random=4' },
  { id: 5, title: '溪流峡谷', description: '清澈溪水穿流而过', image: 'https://picsum.photos/800/600?random=5' },
  { id: 6, title: '梯田风光', description: '层层叠叠的田园美景', image: 'https://picsum.photos/800/600?random=6' },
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
    <div className="w-full">
      {/* Header */}
      <section className="bg-green-600 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Image className="w-12 h-12 mx-auto mb-4 opacity-80" />
          <h1 className="text-4xl font-bold mb-4">风景展示</h1>
          <p className="text-green-100 text-lg">
            欣赏太平寨的自然风光
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sceneryData.map((item) => (
              <div
                key={item.id}
                className="card cursor-pointer group"
                onClick={() => openLightbox(item)}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center">
                    <Image className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg text-gray-800">{item.title}</h3>
                  <p className="text-gray-500 text-sm mt-1">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300"
            onClick={closeLightbox}
          >
            <X className="w-8 h-8" />
          </button>

          <button
            className="absolute left-4 text-white hover:text-gray-300"
            onClick={(e) => { e.stopPropagation(); navigateImage('prev'); }}
          >
            <ChevronLeft className="w-10 h-10" />
          </button>

          <div
            className="max-w-4xl max-h-[80vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-w-full max-h-[70vh] object-contain"
            />
            <div className="text-center text-white mt-4">
              <h3 className="text-xl font-bold">{selectedImage.title}</h3>
              <p className="text-gray-300 mt-1">{selectedImage.description}</p>
            </div>
          </div>

          <button
            className="absolute right-4 text-white hover:text-gray-300"
            onClick={(e) => { e.stopPropagation(); navigateImage('next'); }}
          >
            <ChevronRight className="w-10 h-10" />
          </button>
        </div>
      )}
    </div>
  )
}

export default Scenery
