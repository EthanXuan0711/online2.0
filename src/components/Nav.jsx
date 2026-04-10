export default function Nav() {
  const scrollToJoin = () => {
    document.getElementById('join')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav>
      <div className="wrap">
        <div className="brand">地球<i>Online</i></div>
        <div className="nav-links">
          <a href="#engine">推演引擎</a>
          <a href="#demo">推演示例</a>
          <a href="#radar">命盘</a>
          <a href="#join">加入内测</a>
        </div>
        <button className="nav-cta" onClick={scrollToJoin}>开始推演</button>
      </div>
    </nav>
  )
}
