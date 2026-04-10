import { useEffect, useRef } from 'react'

function AstrolabeSVG() {
  return (
    <svg className="astrolabe-svg" viewBox="0 0 500 500" fill="none">
      <circle cx="250" cy="250" r="240" stroke="rgba(212,168,83,0.15)" strokeWidth="0.5"/>
      <circle cx="250" cy="250" r="238" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5"/>
      <g stroke="rgba(212,168,83,0.25)" strokeWidth="0.5">
        <line x1="250" y1="10" x2="250" y2="22"/><line x1="250" y1="478" x2="250" y2="490"/>
        <line x1="10" y1="250" x2="22" y2="250"/><line x1="478" y1="250" x2="490" y2="250"/>
        <line x1="370" y1="30" x2="364" y2="42"/><line x1="130" y1="458" x2="136" y2="470"/>
        <line x1="420" y1="80" x2="412" y2="90"/><line x1="80" y1="410" x2="88" y2="420"/>
        <line x1="458" y1="130" x2="448" y2="138"/><line x1="42" y1="362" x2="52" y2="370"/>
        <line x1="470" y1="370" x2="458" y2="364"/><line x1="30" y1="130" x2="42" y2="136"/>
      </g>
      <g fontFamily="'Noto Serif SC',serif" fontSize="10" fill="rgba(212,168,83,0.3)" textAnchor="middle">
        <text x="250" y="46">子</text><text x="250" y="468">午</text>
        <text x="46" y="254">酉</text><text x="458" y="254">卯</text>
        <text x="380" y="56">丑</text><text x="120" y="456">未</text>
        <text x="444" y="120">寅</text><text x="56" y="392">申</text>
        <text x="456" y="392">辰</text><text x="44" y="120">戌</text>
        <text x="380" y="456">巳</text><text x="120" y="56">亥</text>
      </g>
      <circle cx="250" cy="250" r="195" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5"/>
      <circle cx="250" cy="250" r="165" stroke="rgba(255,91,79,0.15)" strokeWidth="0.5" strokeDasharray="4 3"/>
      <circle cx="250" cy="250" r="130" stroke="rgba(100,140,255,0.2)" strokeWidth="1"/>
      <g stroke="rgba(255,255,255,0.06)" strokeWidth="0.5">
        <line x1="180" y1="140" x2="220" y2="170"/><line x1="220" y1="170" x2="260" y2="150"/>
        <line x1="260" y1="150" x2="310" y2="180"/><line x1="310" y1="180" x2="330" y2="220"/>
        <line x1="200" y1="320" x2="240" y2="340"/><line x1="240" y1="340" x2="290" y2="310"/>
        <line x1="290" y1="310" x2="320" y2="340"/>
        <line x1="150" y1="230" x2="170" y2="280"/><line x1="170" y1="280" x2="200" y2="320"/>
      </g>
      <g fill="rgba(255,255,255,0.2)">
        <circle cx="180" cy="140" r="2"/><circle cx="220" cy="170" r="1.5"/><circle cx="260" cy="150" r="2.5"/>
        <circle cx="310" cy="180" r="1.5"/><circle cx="330" cy="220" r="2"/><circle cx="200" cy="320" r="1.5"/>
        <circle cx="240" cy="340" r="2.5"/><circle cx="290" cy="310" r="2"/><circle cx="320" cy="340" r="1.5"/>
        <circle cx="150" cy="230" r="1.5"/><circle cx="170" cy="280" r="2"/>
      </g>
      <circle cx="260" cy="150" r="3" fill="rgba(255,91,79,0.5)"/>
      <circle cx="240" cy="340" r="3" fill="rgba(212,168,83,0.6)"/>
      <circle cx="330" cy="220" r="2.5" fill="rgba(100,140,255,0.5)"/>
      <circle cx="250" cy="250" r="90" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5"/>
      <line x1="250" y1="220" x2="250" y2="280" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5"/>
      <line x1="220" y1="250" x2="280" y2="250" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5"/>
      <circle cx="250" cy="250" r="5" fill="rgba(255,91,79,0.25)">
        <animate attributeName="r" values="3;7;3" dur="4s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.4;0.1;0.4" dur="4s" repeatCount="indefinite"/>
      </circle>
      <circle cx="250" cy="250" r="2" fill="var(--red)"/>
    </svg>
  )
}

export default function Hero() {
  const astroRef = useRef(null)

  useEffect(() => {
    const onMouseMove = (e) => {
      if (!astroRef.current) return
      const rx = (e.clientY / window.innerHeight - 0.5) * 8
      const ry = (e.clientX / window.innerWidth - 0.5) * -8
      astroRef.current.style.transform =
        `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`
    }
    document.addEventListener('mousemove', onMouseMove)
    return () => document.removeEventListener('mousemove', onMouseMove)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="hero">
      <div className="glow glow-hero" />
      <div className="hero-deco">演</div>
      <div className="wrap">
        <div className="hero-inner">
          <div className="hero-left">
            <div className="hero-tag">ALPHA · 限量内测中</div>
            <h1>你的人生不是被算出来的<em>而是被推演出来的</em></h1>
            <p className="hero-sub">记忆沉淀为模型，模型驱动推演，推演接受验证，验证反哺修正。</p>
            <div className="hero-btns">
              <button className="btn-primary" onClick={() => scrollTo('join')}>三个问题，开始推演</button>
              <button className="btn-secondary" onClick={() => scrollTo('engine')}>了解推演原理</button>
            </div>
            <div className="hero-stats">
              <div className="hs"><strong>30s</strong><span>首次体验</span></div>
              <div className="hs"><strong>3</strong><span>条推演路径</span></div>
              <div className="hs"><strong>78%</strong><span>平均命中率</span></div>
            </div>
          </div>
          <div className="hero-right">
            <div className="astrolabe-wrap" ref={astroRef}>
              <AstrolabeSVG />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
