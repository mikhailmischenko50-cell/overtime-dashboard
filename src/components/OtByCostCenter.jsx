import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { costCenterData } from '../data/mockData'
import './OtByCostCenter.css'

const BAR_COLOR = '#4a90d9'
const BAR_HIGHLIGHT = '#1565c0'

export default function OtByCostCenter() {
  return (
    <div className="chart-card">
      <div className="chart-header">
        <span className="chart-title">OT By Cost Center</span>
        <button className="chart-add-btn" title="Add widget">+</button>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={costCenterData} margin={{ top: 10, right: 10, left: -10, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 11, fill: '#666' }}
            axisLine={false}
            tickLine={false}
            interval={0}
          />
          <YAxis
            tick={{ fontSize: 11, fill: '#666' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            formatter={(value) => [`${value} hrs`, 'OT Hours']}
            contentStyle={{ fontSize: 12, borderRadius: 4 }}
          />
          <Bar dataKey="hours" radius={[3, 3, 0, 0]}>
            {costCenterData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={index === 1 ? BAR_HIGHLIGHT : BAR_COLOR}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
