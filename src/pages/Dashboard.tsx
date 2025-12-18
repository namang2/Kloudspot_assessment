
import Layout from '../components/Layout'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

const mock = [
  { time: '08:00', value: 150 },
  { time: '10:00', value: 160 },
  { time: '12:00', value: 170 },
  { time: '14:00', value: 180 },
  { time: '16:00', value: 190 },
]

export default function Dashboard() {
  return (
    <Layout>
      <h1>Overview</h1>

      <div className="cards">
        <div className="card"><h3>Live Occupancy</h3><p>734</p></div>
        <div className="card"><h3>Today's Footfall</h3><p>2,436</p></div>
        <div className="card"><h3>Avg Dwell Time</h3><p>08m 30s</p></div>
      </div>

      <div className="chart-card">
        <h3>Overall Occupancy</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={mock}>
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line dataKey="value" stroke="#0f766e" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Layout>
  )
}
