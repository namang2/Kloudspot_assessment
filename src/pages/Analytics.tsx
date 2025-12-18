
import Layout from '../components/Layout'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts'

const demo = [
  { time: '09:00', male: 80, female: 70 },
  { time: '11:00', male: 90, female: 85 },
  { time: '13:00', male: 100, female: 95 },
  { time: '15:00', male: 110, female: 100 },
]

export default function Analytics() {
  return (
    <Layout>
      <h1>Analytics</h1>

      <div className="chart-card">
        <h3>Demographics Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={demo}>
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line dataKey="male" stroke="#2563eb" strokeWidth={2} />
            <Line dataKey="female" stroke="#ec4899" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Layout>
  )
}
