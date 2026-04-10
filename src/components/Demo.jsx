export default function Demo() {
  return (
    <section id="demo" className="demo">
      <div className="glow glow-demo" />
      <div className="wrap">
        <div className="sec-label">推演示例</div>
        <div className="sec-title">一次关于合伙人的推演</div>
        <div className="sec-desc">系统不给你"答案"，给你"地图"。</div>
        <div className="demo-grid">
          <div className="demo-col demo-col-left">
            <div className="demo-col-label a">对话记录</div>
            <div className="chat-line"><span className="chat-role-sys">系统</span><span className="chat-text">最近在纠结什么？</span></div>
            <div className="chat-line"><span className="chat-role-user">你</span><span className="chat-text">在考虑要不要和合伙人分开。他最近几个决策我都不认同。</span></div>
            <div className="chat-line"><span className="chat-role-sys">系统</span><span className="chat-text">最担心什么结果？</span></div>
            <div className="chat-line"><span className="chat-role-user">你</span><span className="chat-text">分开后项目垮掉。但继续下去<b>方向会越走越偏</b>。</span></div>
            <div className="chat-line"><span className="chat-role-sys">系统</span><span className="chat-text">以前遇到过类似的事吗？</span></div>
            <div className="chat-line"><span className="chat-role-user">你</span><span className="chat-text">上次创业也是理念不合散伙的。那次<b>犹豫太久，错过了最佳时机</b>。</span></div>
            <div className="pattern-box">
              <div className="lbl">模式识别</div>
              <p>冲突回避倾向 · 长短期取舍偏短期确定性 · 历史：犹豫导致错过窗口</p>
            </div>
          </div>
          <div className="demo-col">
            <div className="demo-col-label b">推演结果 · 中等把握 · 分支推演</div>
            <div className="infer-bar">
              <div className="dot-pulse"><span></span><span></span><span></span></div>
              <span className="infer-text">推演完成</span>
              <div className="infer-progress"><div className="infer-fill"></div></div>
            </div>
            <div className="path gold">
              <div className="path-head"><span className="path-name">主动摊牌</span><span className="path-pct">45%</span></div>
              <div className="path-desc">30天内正式沟通分歧。关键节点：第15天对方回应态度。风险：关系恶化。最佳结果：达成新共识或干净分手。</div>
            </div>
            <div className="path blue">
              <div className="path-head"><span className="path-name">设置观察期</span><span className="path-pct">35%</span></div>
              <div className="path-desc">约定60天观察期，设定3个可量化标准。风险：错过窗口期。最佳结果：用数据说话。</div>
            </div>
            <div className="path red">
              <div className="path-head"><span className="path-name">立即止损</span><span className="path-pct">20%</span></div>
              <div className="path-desc">基于你"犹豫太久"的历史模式，这次提前行动。风险：短期情绪低落。最佳结果：长期解脱。</div>
            </div>
            <div className="demo-note">建议最小试探：先单独约对方聊一次，不带结论，只听。 · 90天内可回填验证</div>
          </div>
        </div>
      </div>
    </section>
  )
}
