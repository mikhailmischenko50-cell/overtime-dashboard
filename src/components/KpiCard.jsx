import './KpiCard.css'

export default function KpiCard({ title, value, formattedValue, change, vsLabel, arrowUp }) {
  const isNegativeChange = change < 0
  // For OT metrics, a decrease is generally good (green) and increase is bad (red)
  const changeColor = isNegativeChange ? '#2e7d32' : '#c62828'
  const arrowSymbol = arrowUp ? '▲' : '▼'

  return (
    <div className="kpi-card">
      <div className="kpi-title">{title}</div>
      <div className="kpi-value">{formattedValue}</div>
      <div className="kpi-change" style={{ color: changeColor }}>
        <span className="kpi-arrow">{arrowSymbol}</span>
        <span>{Math.abs(change)}% {vsLabel}</span>
      </div>
    </div>
  )
}
