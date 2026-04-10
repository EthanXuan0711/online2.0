export default function Radar() {
  return (
    <section id="radar" className="radar">
      <div className="glow glow-radar" />
      <div className="wrap">
        <div className="sec-label">你的命盘</div>
        <div className="sec-title">十维人格，动态演化</div>
        <div className="sec-desc">不是静态标签，而是随你一起变化的时间曲线。</div>
        <div className="radar-layout">
          <div className="radar-svg-wrap">
            <svg viewBox="0 0 300 300">
              <g stroke="rgba(255,255,255,0.05)" fill="none" strokeWidth="0.5">
                <polygon points="150,30 270,105 225,255 75,255 30,105"/>
                <polygon points="150,60 240,117 207,225 93,225 60,117"/>
                <polygon points="150,90 210,129 189,195 111,195 90,129"/>
                <polygon points="150,120 180,141 171,165 129,165 120,141"/>
              </g>
              <g stroke="rgba(255,255,255,0.03)" strokeWidth="0.5">
                <line x1="150" y1="30" x2="150" y2="150"/>
                <line x1="270" y1="105" x2="150" y2="150"/>
                <line x1="225" y1="255" x2="150" y2="150"/>
                <line x1="75" y1="255" x2="150" y2="150"/>
                <line x1="30" y1="105" x2="150" y2="150"/>
              </g>
              <polygon points="150,50 255,110 200,240 85,230 55,115" fill="rgba(100,180,220,0.06)" stroke="rgba(100,180,220,0.3)" strokeWidth="1"/>
              <g fill="rgba(100,180,220,0.7)">
                <circle cx="150" cy="50" r="3"/><circle cx="255" cy="110" r="3"/>
                <circle cx="200" cy="240" r="3"/><circle cx="85" cy="230" r="3"/>
                <circle cx="55" cy="115" r="3"/>
              </g>
              <g fontFamily="'Noto Serif SC',serif" fontSize="9" fill="rgba(255,255,255,0.3)" textAnchor="middle">
                <text x="150" y="22">风险偏好</text>
                <text x="282" y="108">控制欲</text>
                <text x="235" y="272">信任水平</text>
                <text x="65" y="272">依赖倾向</text>
                <text x="18" y="108">防御性</text>
              </g>
            </svg>
          </div>
          <div className="radar-dims">
            {[
              { name: '风险偏好', val: 82 },
              { name: '控制欲', val: 68 },
              { name: '信任水平', val: 55 },
              { name: '依赖倾向', val: 40 },
              { name: '防御性', val: 73 },
            ].map((d) => (
              <div className="radar-dim" key={d.name}>
                <span className="radar-dim-name">{d.name}</span>
                <div className="radar-bar-track">
                  <div className="radar-bar-fill" style={{ width: d.val + '%' }} />
                </div>
                <span className="radar-bar-val">{d.val}</span>
              </div>
            ))}
            <div className="radar-note">示例数据 · 基于10+次对话和2次回填生成 · 置信度：中等</div>
          </div>
        </div>
      </div>
    </section>
  )
}
