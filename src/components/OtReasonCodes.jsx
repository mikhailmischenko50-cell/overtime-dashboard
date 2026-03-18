import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend,
} from 'recharts'
import { reasonCodesData } from '../data/mockData'
import './OtReasonCodes.css'

export default function OtReasonCodes() {
  return (
    <div className="reason-card">
      <div className="reason-header">
        <span className="reason-title">OT Reason Codes</span>
        <div className="reason-actions">
          <button className="reason-btn">+ Filter</button>
          <button className="reason-btn">+</button>
        </div>
      </div>

      <div className="reason-legend">
        {reasonCodesData.map((item) => (
          <span key={item.name} className="legend-item">
            <span
              className="legend-dot"
              style={{ backgroundColor: item.color }}
            />
            {item.name}
          </span>
        ))}
      </div>

      <ResponsiveContainer width="100%" height={160}>
        <BarChart
          data={reasonCodesData}
          layout="vertical"
          margin={{ top: 4, right: 20, left: 10, bottom: 4 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0" />
          <XAxis
            type="number"
            tick={{ fontSize: 11, fill: '#666' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
          />
          <YAxis
            type="category"
            dataKey="name"
            tick={{ fontSize: 11, fill: '#666' }}
            axisLine={false}
            tickLine={false}
            width={120}
          />
          <Tooltip
            formatter={(value) => [`$${value.toLocaleString()}`, 'OT Cost']}
            contentStyle={{ fontSize: 12, borderRadius: 4 }}
          />
          <Bar dataKey="value" radius={[0, 3, 3, 0]} barSize={18}>
            {reasonCodesData.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
