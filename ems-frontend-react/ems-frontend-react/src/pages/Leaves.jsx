import { useEffect, useState } from 'react'
import api from '../api/axios.js'

export default function Leaves() {
  const [data,setData] = useState([])
  const [total,setTotal] = useState(0)
  const [page,setPage] = useState(1)
  const [status,setStatus] = useState('all')
  const pageSize = 10

  const load = async () => {
    const res = await api.get('/leaves', { params: { page, pageSize, status } })
    setData(res.data.data); setTotal(res.data.total)
  }

  useEffect(()=>{ load() }, [page, status])

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xl font-semibold">Leaves</h2>
        <select className="input max-w-xs" value={status} onChange={e=>{setPage(1);setStatus(e.target.value)}}>
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>
      <table className="w-full text-left">
        <thead><tr className="border-b"><th className="py-2">Employee</th><th>Start</th><th>End</th><th>Status</th><th>Reason</th></tr></thead>
        <tbody>
          {data.map(l => (
            <tr key={l._id} className="border-b">
              <td className="py-2">{l.employee?.user?.name}</td>
              <td>{new Date(l.startDate).toLocaleDateString()}</td>
              <td>{new Date(l.endDate).toLocaleDateString()}</td>
              <td className="capitalize">{l.status}</td>
              <td className="max-w-lg truncate" title={l.reason}>{l.reason}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm text-gray-600">Total: {total}</span>
        <div className="space-x-2">
          <button className="btn" onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}>Prev</button>
          <button className="btn" onClick={()=>setPage(p=>p+1)} disabled={page*pageSize>=total}>Next</button>
        </div>
      </div>
    </div>
  )
}
