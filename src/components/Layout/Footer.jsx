import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer-wave">
        <svg viewBox="0 0 1440 50" preserveAspectRatio="none">
          <path fill="#F5F0E8" d="M0,25 C360,50 720,0 1080,25 C1260,37 1380,25 1440,25 L1440,50 L0,50 Z"/>
        </svg>
      </div>
      <div className="footer-content">
        <div className="footer-brand">
          <h3>太平寨</h3>
          <p>
            守护每一座正在消失的古村落，<br/>
            让千年文脉在数字时代延续新生。
          </p>
        </div>
        <div className="footer-col">
          <h4>探索</h4>
          <ul>
            <li><Link to="/">全部古村</Link></li>
            <li><Link to="/scenery">风景展示</Link></li>
            <li><Link to="/culture">文化特色</Link></li>
            <li><Link to="/guide">游览攻略</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>资源</h4>
          <ul>
            <li><a href="#">研究文献</a></li>
            <li><a href="#">保护报告</a></li>
            <li><a href="#">建筑图库</a></li>
            <li><a href="#">口述历史</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>参与</h4>
          <ul>
            <li><a href="#">志愿加入</a></li>
            <li><a href="#">投稿分享</a></li>
            <li><a href="#">合作洽谈</a></li>
            <li><a href="#">联系我们</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 太平寨 · 守护山水间的文明记忆</span>
        <div className="footer-seal">寨</div>
      </div>
    </footer>
  )
}

export default Footer
