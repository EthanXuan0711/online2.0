export default function Join() {
  return (
    <section id="join" className="join">
      <div className="glow glow-join" />
      <div className="wrap">
        <div className="join-box">
          <svg className="join-astro" viewBox="0 0 500 500" fill="none">
            <circle cx="250" cy="250" r="240" stroke="rgba(212,168,83,0.2)" strokeWidth="0.5"/>
            <circle cx="250" cy="250" r="200" stroke="rgba(212,168,83,0.12)" strokeWidth="0.5"/>
            <circle cx="250" cy="250" r="155" stroke="rgba(255,91,79,0.12)" strokeWidth="0.5" strokeDasharray="4 3"/>
            <circle cx="250" cy="250" r="110" stroke="rgba(100,140,255,0.15)" strokeWidth="0.5"/>
            <circle cx="250" cy="250" r="60" stroke="rgba(212,168,83,0.08)" strokeWidth="0.5"/>
            <g stroke="rgba(212,168,83,0.06)" strokeWidth="0.5">
              <line x1="250" y1="10" x2="250" y2="490"/>
              <line x1="10" y1="250" x2="490" y2="250"/>
              <line x1="80" y1="80" x2="420" y2="420"/>
              <line x1="420" y1="80" x2="80" y2="420"/>
            </g>
          </svg>
          <div className="join-card">
            <h2>别人告诉你命运是什么。<br/>我们和你一起<span>看它怎么走</span>。</h2>
            <p className="join-sub">内测期全功能免费。成为最早一批让系统认识你的人。</p>
            <div className="join-form">
              <input className="join-input" type="email" placeholder="你的邮箱" />
              <button className="join-submit">加入内测</button>
            </div>
            <div className="join-note">Alpha 阶段 · 不是算命工具，是决策系统</div>
          </div>
          <div className="join-urgency">
            <div className="ju-item"><div className="ju-num hot">127</div><div className="ju-label">剩余名额</div></div>
            <div className="ju-item"><div className="ju-num">373</div><div className="ju-label">已加入</div></div>
            <div className="ju-item"><div className="ju-num">78%</div><div className="ju-label">推演命中率</div></div>
          </div>
          <div className="join-quotes">
            <div className="jq">
              <div className="jq-text">推演说我会在犹豫中错过窗口期，和上次一模一样。这次我提前行动了。</div>
              <div className="jq-who">创业者 · 合伙人决策</div>
            </div>
            <div className="jq">
              <div className="jq-text">不是告诉我该怎么做，而是让我看到三条路各自的代价。选择变得清晰了。</div>
              <div className="jq-who">产品经理 · 跳槽决策</div>
            </div>
            <div className="jq">
              <div className="jq-text">回填结果后发现系统说对了七成。更重要的是，它告诉我哪里说错了。</div>
              <div className="jq-who">自由职业者 · 关系决策</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
