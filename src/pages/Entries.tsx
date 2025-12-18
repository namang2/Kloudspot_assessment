
import Layout from '../components/Layout'

const data = [
  { name: 'Alice Johnson', sex: 'Female', entry: '11:05', exit: '--', dwell: '--' },
  { name: 'Brian Smith', sex: 'Male', entry: '11:03', exit: '--', dwell: '--' },
]

export default function Entries() {
  return (
    <Layout>
      <h1>Crowd Entries</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th><th>Sex</th><th>Entry</th><th>Exit</th><th>Dwell</th>
          </tr>
        </thead>
        <tbody>
          {data.map((r, i) => (
            <tr key={i}>
              <td>{r.name}</td>
              <td>{r.sex}</td>
              <td>{r.entry}</td>
              <td>{r.exit}</td>
              <td>{r.dwell}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Layout>
  )
}
