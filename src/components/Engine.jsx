const items = [
  { num: '壹', title: '记忆底座', desc: '聊天即建档。系统从对话中识别关键转折点和决策模式，你只需确认，不需填表。' },
  { num: '贰', title: '动态模型', desc: '十个维度的人格画像，不是贴标签，而是画曲线。你的风险偏好在创业后上升了，系统知道。' },
  { num: '叁', title: '时空触发', desc: '把"这件事"放进你的人生坐标里。理解它在你的阶段、模式和关系网中的位置。' },
  { num: '肆', title: '路径推演', desc: '不给唯一答案，给你三条路。每条路附带触发条件、风险概率和最小试探动作。' },
  { num: '伍', title: '结果回填', desc: '90天后系统会问你：推演对了吗？说对的强化，说错的修正。这是信任的来源。' },
  { num: '陆', title: '边界管理', desc: '高把握、中等把握、需要更多信息。三档判断强度，不把猜测包装成预言。' },
]

export default function Engine() {
  return (
    <section id="engine" className="engine">
      <div className="glow glow-engine" />
      <div className="wrap">
        <div className="sec-label">推演引擎</div>
        <div className="sec-title">六个模块，一个闭环</div>
        <div className="sec-desc">每一次对话都在让系统更懂你。每一次回填都在让推演更准。</div>
        <div className="engine-grid">
          {items.map((item) => (
            <div className="engine-item" key={item.num}>
              <div className="engine-num">{item.num}</div>
              <div className="engine-body">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
