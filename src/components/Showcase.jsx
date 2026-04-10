export default function Showcase() {
  return (
    <section className="showcase">
      <div className="glow-show" />
      <div className="wrap">
        <div className="showcase-label">产品预览</div>
        <div className="showcase-title">推演不是猜测，是有结构的路径分析</div>
        <div className="showcase-frame">
          <div className="showcase-bar">
            <div className="showcase-dot r"></div>
            <div className="showcase-dot y"></div>
            <div className="showcase-dot g"></div>
            <span>地球Online — 推演工作台</span>
          </div>
          <div className="showcase-body">
            <div className="showcase-card">
              <span className="sc-icon">{'\u{1F9E0}'}</span>
              <h4>记忆时间线</h4>
              <p>你的关键转折点、决策日志和关系变化，自动从对话中提取，形成可追溯的人生坐标。</p>
            </div>
            <div className="showcase-card">
              <span className="sc-icon">{'\u{1F300}'}</span>
              <h4>动态命盘</h4>
              <p>十维人格不是标签，是曲线。拖动时间轴，看你的风险偏好如何在创业后发生了变化。</p>
            </div>
            <div className="showcase-card">
              <span className="sc-icon">{'\u{1F500}'}</span>
              <h4>路径推演器</h4>
              <p>输入当前困境，系统给出三条路径。每条路有概率、风险、触发条件和最小试探动作。</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
