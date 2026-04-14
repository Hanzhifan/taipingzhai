import { Mountain } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Mountain className="w-6 h-6 text-primary-400" />
            <span className="font-bold text-lg text-white">太平寨</span>
          </div>
          <p className="text-sm">
            © 2024 太平寨乡村展示平台. 保留所有权利.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
