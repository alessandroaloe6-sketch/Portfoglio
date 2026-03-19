export default function TimelineItem({ title, org, date, desc, badge }) {
  return (
    <div className="tl-item">
      <div className="tl-dot" />
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '.3rem', marginBottom: '.4rem' }}>
        <div>
          <div style={{ color: '#00ff41', fontSize: '.83rem' }}>{title}</div>
          <div style={{ color: '#4a8a4a', fontSize: '.7rem', marginTop: 2 }}>{org}</div>
        </div>
        <div style={{ display: 'flex', gap: '.35rem', alignItems: 'center', flexWrap: 'wrap' }}>
          {badge && (
            <span style={{ fontSize: '.55rem', padding: '2px 6px', background: 'rgba(255,200,0,.08)', color: '#ffc800', border: '1px solid rgba(255,200,0,.2)', borderRadius: 3 }}>
              {badge}
            </span>
          )}
          <span style={{ fontSize: '.62rem', color: '#2a5a2a' }}>{date}</span>
        </div>
      </div>
      <p style={{ color: '#3d7a3d', fontSize: '.73rem', lineHeight: 1.75 }}>{desc}</p>
    </div>
  )
}
