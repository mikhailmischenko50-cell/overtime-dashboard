import { useState } from 'react'
import { topEarners } from '../data/mockData'
import './TopOtEarners.css'

const COLUMNS = [
  { key: 'id', label: 'Employee ID' },
  { key: 'firstName', label: 'First Name' },
  { key: 'lastName', label: 'Last Name' },
  { key: 'costCenter', label: 'Cost Center' },
  { key: 'jobTitle', label: 'Job Title' },
  { key: 'avgHoursCurrent', label: 'Avg OT Hrs (Current)' },
  { key: 'avgHoursPrior', label: 'Avg OT Hrs (Prior)' },
]

export default function TopOtEarners() {
  const [sortKey, setSortKey] = useState('avgHoursCurrent')
  const [sortAsc, setSortAsc] = useState(false)

  const sorted = [...topEarners].sort((a, b) => {
    const av = a[sortKey]
    const bv = b[sortKey]
    if (av < bv) return sortAsc ? -1 : 1
    if (av > bv) return sortAsc ? 1 : -1
    return 0
  })

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortAsc((v) => !v)
    } else {
      setSortKey(key)
      setSortAsc(false)
    }
  }

  return (
    <div className="earners-card">
      <div className="earners-title">Top 10 OT Earners</div>
      <div className="earners-table-wrapper">
        <table className="earners-table">
          <thead>
            <tr>
              {COLUMNS.map((col) => (
                <th
                  key={col.key}
                  className={`earners-th ${sortKey === col.key ? 'sorted' : ''}`}
                  onClick={() => handleSort(col.key)}
                >
                  {col.label}
                  <span className="sort-icon">
                    {sortKey === col.key ? (sortAsc ? ' ▲' : ' ▼') : ' ⇅'}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((row, i) => (
              <tr key={row.id} className={i % 2 === 0 ? 'row-even' : 'row-odd'}>
                <td>{row.id}</td>
                <td>{row.firstName}</td>
                <td>{row.lastName}</td>
                <td>{row.costCenter}</td>
                <td>{row.jobTitle}</td>
                <td className="num-cell">{row.avgHoursCurrent.toFixed(2)}</td>
                <td className="num-cell">{row.avgHoursPrior.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
