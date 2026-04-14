import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, ArrowRight } from 'lucide-react'

const villages = [
  {
    title: '太平寨主村',
    location: '安徽·黄山',
    badge: '核心景区',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    description: '太平寨核心村落保存着完好的明清古建筑群，青砖黛瓦，马头墙昂首挺立。水系穿村而过，滋养出独特的徽派建筑风格。',
    tags: ['徽派建筑', '水系奇观'],
  },
  {
    title: '东山日出',
    location: '安徽·太平寨',
    badge: '最佳观景点',
    gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    description: '登临东山之巅可观日出云海，当晨曦穿透薄雾洒落山寨，金色光芒与古村交相辉映，宛如仙境。',
    tags: ['自然风光', '日出云海'],
  },
  {
    title: '西递古巷',
    location: '安徽·黄山',
    badge: '世界文化遗产',
    gradient: 'linear-gradient(135deg, #c53d43 0%, #e07b54 100%)',
    description: '西递古巷幽深绵长，青石板路记录着千年岁月的沧桑。两侧古宅林立，每一扇门后都藏着动人的故事。',
    tags: ['古巷风情', '历史遗迹'],
  },
]

function Home() {
  const starsRef = useRef(null)

  useEffect(() => {
    // 生成星空
    const starsContainer = starsRef.current
    if (!starsContainer) return

    for (let i = 0; i < 60; i++) {
      const star = document.createElement('div')
      star.className = 'star'
      star.style.left = Math.random() * 100 + '%'
      star.style.top = Math.random() * 100 + '%'
      star.style.animationDelay = Math.random() * 5 + 's'
      star.style.opacity = Math.max(0.3, Math.random())
      const size = Math.random() * 2 + 1
      star.style.width = size + 'px'
      star.style.height = size + 'px'
      starsContainer.appendChild(star)
    }

    // 滚动显示动画
    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, observerOptions)

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))

    // 统计数字动画
    const statsSection = document.querySelector('.stats-section')
    if (statsSection) {
      let hasAnimated = false
      const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !hasAnimated) {
            hasAnimated = true
            animateNumbers()
          }
        })
      }, { threshold: 0.3 })
      statsObserver.observe(statsSection)
    }

    function animateNumbers() {
      const statNumbers = document.querySelectorAll('.stat-number')
      statNumbers.forEach(stat => {
        const text = stat.textContent
        const match = text.match(/(\d+)/)
        if (!match) return

        const target = parseInt(match[1])
        const suffix = text.replace(/\d+/, '')
        let current = 0
        const increment = target / 60
        const timer = setInterval(() => {
          current += increment
          if (current >= target) {
            current = target
            clearInterval(timer)
          }
          stat.innerHTML = Math.floor(current) + '<span class="stat-unit">' + suffix.replace(/[+\s]/g, '') + '</span>'

          if (text.includes('+')) {
            stat.innerHTML = Math.floor(current) + '<span class="stat-unit">+</span>'
          } else if (text === '∞') {
            stat.innerHTML = '∞'
          }
        }, 25)
      })
    }

    return () => {
      // 清理星空
      while (starsContainer.firstChild) {
        starsContainer.removeChild(starsContainer.firstChild)
      }
    }
  }, [])

  return (
    <div className="w-full">
      {/* Hero 英雄区 */}
      <section className="hero" id="home">
        {/* 星空点缀 */}
        <div className="hero-stars" ref={starsRef}></div>

        {/* 远山 SVG 层 */}
        <div className="mountains-container">
          <svg className="mountain-layer mountain-far" viewBox="0 0 1440 320" preserveAspectRatio="none">
            <path fill="#5a6e7a" d="M0,280 Q180,200 360,230 T720,190 T1080,220 T1440,180 L1440,320 L0,320 Z"/>
            <path fill="#5a6e7a" d="M200,270 Q350,210 500,250 T850,200 T1150,240 L1300,215 L1440,235 L1440,320 L0,320 Z"/>
          </svg>
          <svg className="mountain-layer mountain-mid" viewBox="0 0 1440 340" preserveAspectRatio="none">
            <path fill="#7a8f94" d="M0,290 Q200,220 400,260 T800,210 T1200,250 L1440,225 L1440,340 L0,340 Z"/>
            <path fill="#7a8f94" d="M150,275 Q300,230 550,265 T900,225 T1250,260 L1440,240 L1440,340 L0,340 Z"/>
            <path fill="#7a8f94" d="M600,250 Q750,205 950,245 T1350,215 L1440,230 L1440,340 L0,340 Z"/>
          </svg>
          <svg className="mountain-layer mountain-near" viewBox="0 0 1440 360" preserveAspectRatio="none">
            <path fill="#a8b4ab" d="M0,310 Q240,250 480,290 T960,250 T1440,280 L1440,360 L0,360 Z"/>
            <path fill="#a8b4ab" d="M100,295 Q280,255 520,285 T940,255 T1320,280 L1440,270 L1440,360 L0,360 Z"/>
          </svg>
        </div>

        {/* 雾气飘动 */}
        <div className="mist-layer"></div>
        <div className="mist-layer mist-layer-2"></div>

        {/* 主内容 */}
        <div className="hero-content">
          <div className="hero-seal seal-hover">寨</div>
          <h1 className="hero-title">太平寨</h1>
          <p className="hero-subtitle">寻访山水人家 · 邂逅千年时光</p>
          <p className="hero-desc">
            踏入被岁月温柔以待的古老山寨，青石板路蜿蜒向远山深处，<br/>
            炊烟袅袅间，听见时光流淌的声音。
          </p>
          <div className="hero-divider">
            <span className="hero-divider-line"></span>
            <span className="hero-divider-dot"></span>
            <span className="hero-divider-line"></span>
          </div>
          <div className="hero-cta">
            <Link to="/scenery" className="btn btn-primary">
              开启寻访之旅
            </Link>
            <Link to="/guide" className="btn btn-outline">
              了解更多
            </Link>
          </div>
        </div>

        {/* 滚动提示 */}
        <div className="scroll-hint">
          <span>向下探索</span>
          <div className="scroll-hint-line"></div>
        </div>
      </section>

      {/* 分隔装饰 */}
      <div className="section-divider">
        <span className="divider-line"></span>
        <svg className="divider-icon" viewBox="0 0 24 24">
          <path d="M12 2L13.09 8.26L19 6L14.74 11.26L21 12L14.74 12.74L19 18L13.09 15.74L12 22L10.91 15.74L5 18L9.26 12.74L3 12L9.26 11.26L5 6L10.91 8.26z"/>
        </svg>
        <span className="divider-line"></span>
      </div>

      {/* 古村探幽 — 村落卡片 */}
      <section className="villages-section" id="villages">
        <div className="section-header reveal">
          <span className="section-tag">Ancient Villages</span>
          <h2 className="section-title">太平胜景</h2>
          <p className="section-subtitle">
            每一处景致，都是一首凝固的诗。太平寨的山山水水，<br/>
            以其独特的魅力，书写着永不枯竭的故事。
          </p>
        </div>

        <div className="villages-grid">
          {villages.map((village, index) => (
            <article className="village-card reveal" key={index}>
              <div className="card-image-wrapper">
                <div
                  className="card-image-placeholder"
                  style={{
                    background: village.gradient,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontFamily: "'Ma Shan Zheng', cursive",
                    fontSize: '1.875rem',
                    letterSpacing: '0.1em'
                  }}
                >
                  {village.title}
                </div>
                <div className="card-image-overlay"></div>
                <span className="card-badge">{village.badge}</span>
              </div>
              <div className="card-body">
                <div className="card-location">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                  {village.location}
                </div>
                <h3 className="card-title">{village.title}</h3>
                <p className="card-text">{village.description}</p>
                <div className="card-footer">
                  <div className="card-tags">
                    {village.tags.map((tag, tagIndex) => (
                      <span className="tag" key={tagIndex}>{tag}</span>
                    ))}
                  </div>
                  <Link to="/scenery" className="card-link">
                    探索详情
                    <svg viewBox="0 0 24 24">
                      <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
                    </svg>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 诗词引言 */}
      <section className="quote-section">
        <div className="quote-bg-pattern"></div>
        <div className="quote-content reveal">
          <div className="quote-mark">"</div>
          <p className="quote-text">
            绿树村边合，青山郭外斜。<br/>
            开轩面场圃，把酒话桑麻。
          </p>
          <p className="quote-author">—— 孟浩然 <span>《过故人庄》</span></p>
        </div>
      </section>

      {/* 统计数据 */}
      <section className="stats-section">
        <div className="section-header reveal">
          <span className="section-tag">Heritage in Numbers</span>
          <h2 className="section-title">数字太平</h2>
        </div>
        <div className="stats-grid reveal">
          <div className="stat-item">
            <div className="stat-number">500<span className="stat-unit">+</span></div>
            <div className="stat-label">年历史积淀</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">32<span className="stat-unit"></span></div>
            <div className="stat-label">处古建筑群</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">8<span className="stat-unit"></span></div>
            <div className="stat-label">大景观节点</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">∞</div>
            <div className="stat-label">待发现之美</div>
          </div>
        </div>
      </section>

      {/* 山水寻迹 */}
      <section className="explore-section" id="explore">
        <div className="explore-content">
          <div className="explore-info reveal">
            <span className="section-tag" style={{ color: '#2E5C85' }}>Interactive Map</span>
            <h2 className="explore-title">
              山水寻迹<br/>绘一幅你的探访地图
            </h2>
            <p className="explore-text">
              从主村核心到东西山峦，从古巷深处到梯田尽头，
              太平寨的每一处角落都藏着独特的美。让我们一同绘制这份珍贵的探访地图。
            </p>
            <ul className="explore-features">
              <li className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                </div>
                <div className="feature-text">
                  <h4>精准定位</h4>
                  <p>每处景观的GPS坐标与最佳探访路线规划</p>
                </div>
              </li>
              <li className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                  </svg>
                </div>
                <div className="feature-text">
                  <h4>深度档案</h4>
                  <p>历史沿革、建筑风格、民俗传说一应俱全</p>
                </div>
              </li>
              <li className="feature-item">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z"/>
                  </svg>
                </div>
                <div className="feature-text">
                  <h4>四季影像</h4>
                  <p>春夏秋冬不同时节的绝美风光记录</p>
                </div>
              </li>
            </ul>
            <Link to="/guide" className="btn btn-primary">
              打开地图探索
            </Link>
          </div>
          <div className="explore-map-visual reveal">
            <div className="map-pins">
              <div className="map-pin" title="主村"></div>
              <div className="map-pin" title="东山"></div>
              <div className="map-pin" title="西递"></div>
              <div className="map-pin" title="梯田"></div>
            </div>
            <div className="map-decoration">
              <svg viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              <p>交互地图区域</p>
              <small>可替换为实际地图组件</small>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
