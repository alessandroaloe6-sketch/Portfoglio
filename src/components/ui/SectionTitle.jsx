export default function SectionTitle({ label }) {
  return (
    <div className="section-title">
      <div className="section-title-line" style={{ background: 'linear-gradient(90deg,transparent,rgba(0,255,65,.3))' }} />
      <span className="section-title-text">// {label}</span>
      <div className="section-title-line" style={{ background: 'linear-gradient(90deg,rgba(0,255,65,.3),transparent)' }} />
    </div>
  )
}
