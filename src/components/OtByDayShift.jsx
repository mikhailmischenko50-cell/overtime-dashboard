import { dayShiftData } from '../data/mockData'
import './OtByDayShift.css'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function getHeatColor(value) {
  if (value <= 2) return { bg: '#4caf50', text: '#fff' }
  if (value === 3) return { bg: '#ffeb3b', text: '#333' }
  return { bg: '#f44336', text: '#fff' }
}

export default function OtByDayShift() {
  return (
    <div className="heatmap-card">
      <div className="heatmap-title">OT by Day/Shift</div>
      <div className="heatmap-table-wrapper">
        <table className="heatmap-table">
          <thead>
            <tr>
              <th className="shift-col-header"></th>
              {DAYS.map((d) => (
                <th key={d} className="day-header">{d}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dayShiftData.map((row) => (
              <tr key={row.shift}>
                <td className="shift-label">{row.shift}</td>
                {DAYS.map((d) => {
                  const { bg, text } = getHeatColor(row[d])
                  return (
                    <td
                      key={d}
                      className="heat-cell"
                      style={{ backgroundColor: bg, color: text }}
                      title={`${row.shift} / ${d}: Level ${row[d]}`}
                    />
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
