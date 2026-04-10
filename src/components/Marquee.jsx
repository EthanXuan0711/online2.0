const tags = [
  '记忆底座', '动态命盘', '时空触发', '<b>多路径推演</b>',
  '结果回填', '边界管理', '关系决策', '<b>重大选择</b>',
  '时机判断', '自我认知', '推演命中率 78%', '<b>不是算命，是推演</b>',
  '记忆底座', '动态命盘', '时空触发', '<b>多路径推演</b>',
  '结果回填', '边界管理', '关系决策', '<b>重大选择</b>',
  '时机判断', '自我认知', '推演命中率 78%', '<b>不是算命，是推演</b>',
]

export default function Marquee() {
  return (
    <div className="marquee-wrap">
      <div className="marquee">
        {tags.map((tag, i) => (
          <span key={i} dangerouslySetInnerHTML={{ __html: tag }} />
        ))}
      </div>
    </div>
  )
}
