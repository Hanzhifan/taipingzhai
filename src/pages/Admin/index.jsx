import { useState, useEffect } from 'react'
import { Link, Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { LayoutDashboard, Image, BookOpen, Utensils, MapPin, LogOut, Menu, X, Plus, Edit, Trash2 } from 'lucide-react'

// 模拟数据
const initialData = {
  scenery: [
    { id: 1, title: '太平寨瀑布', image: 'https://picsum.photos/400/300?random=1', description: '村口最大的瀑布' },
    { id: 2, title: '古长城遗址', image: 'https://picsum.photos/400/300?random=2', description: '历史遗迹' },
  ],
  history: [
    { id: 1, title: '太平寨的由来', content: '太平寨建于明朝...' },
  ],
  culture: [
    { id: 1, title: '传统节日', content: '每年农历新年...' },
  ],
  guide: [
    { id: 1, title: '交通指南', content: '从县城出发...' },
  ],
}

function AdminDashboard() {
  const navigate = useNavigate()
  const location = useLocation()
  const [activeTab, setActiveTab] = useState('scenery')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [data, setData] = useState(initialData)
  const [showModal, setShowModal] = useState(false)
  const [editingItem, setEditingItem] = useState(null)

  const handleLogout = () => {
    localStorage.removeItem('admin_token')
    navigate('/admin/login')
  }

  const tabs = [
    { id: 'scenery', label: '风景管理', icon: Image },
    { id: 'history', label: '村史管理', icon: BookOpen },
    { id: 'culture', label: '文化管理', icon: Utensils },
    { id: 'guide', label: '攻略管理', icon: MapPin },
  ]

  const renderContent = () => {
    switch (activeTab) {
      case 'scenery':
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">风景图片管理</h2>
              <button
                onClick={() => { setEditingItem(null); setShowModal(true); }}
                className="bg-primary-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-primary-700"
              >
                <Plus className="w-4 h-4" /> 添加
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.scenery.map((item) => (
                <div key={item.id} className="bg-white rounded-lg shadow p-4">
                  <img src={item.image} alt={item.title} className="w-full h-40 object-cover rounded-lg mb-3" />
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-gray-500 text-sm">{item.description}</p>
                  <div className="flex gap-2 mt-3">
                    <button className="text-primary-600 hover:text-primary-700 flex items-center gap-1 text-sm">
                      <Edit className="w-4 h-4" /> 编辑
                    </button>
                    <button className="text-red-600 hover:text-red-700 flex items-center gap-1 text-sm">
                      <Trash2 className="w-4 h-4" /> 删除
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      case 'history':
      case 'culture':
      case 'guide':
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">
                {tabs.find(t => t.id === activeTab)?.label}
              </h2>
              <button
                onClick={() => { setEditingItem(null); setShowModal(true); }}
                className="bg-primary-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-primary-700"
              >
                <Plus className="w-4 h-4" /> 添加
              </button>
            </div>
            <div className="space-y-3">
              {data[activeTab].map((item) => (
                <div key={item.id} className="bg-white rounded-lg shadow p-4 flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-gray-500 text-sm mt-1">{item.content}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="text-primary-600 hover:text-primary-700">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button className="text-red-600 hover:text-red-700">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm fixed top-0 left-0 right-0 z-50">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <button
              className="md:hidden p-2"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              {isSidebarOpen ? <X /> : <Menu />}
            </button>
            <Link to="/" className="font-bold text-lg">太平寨管理后台</Link>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-gray-600 hover:text-red-600"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">退出</span>
          </button>
        </div>
      </header>

      <div className="flex pt-16">
        {/* Sidebar */}
        <aside className={`fixed md:static inset-y-16 left-0 z-40 w-64 bg-white shadow-md transform transition-transform md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <nav className="p-4 space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setIsSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary-50 text-primary-600'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 md:ml-0">
          {renderContent()}
        </main>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-lg">
            <h3 className="text-xl font-bold mb-4">
              {editingItem ? '编辑' : '添加'}内容
            </h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">标题</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  placeholder="请输入标题"
                />
              </div>
              {activeTab === 'scenery' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">图片链接</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                      placeholder="请输入图片URL"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">描述</label>
                    <textarea
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                      rows="2"
                      placeholder="请输入描述"
                    />
                  </div>
                </>
              )}
              {activeTab !== 'scenery' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">内容</label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    rows="4"
                    placeholder="请输入内容"
                  />
                </div>
              )}
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                >
                  取消
                </button>
                <button
                  type="button"
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  保存
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminDashboard
