import { useEffect, useState } from 'react'
import api from '../api/axios.js'
import { Link } from 'react-router-dom'

export default function Employees() {
  const [data,setData] = useState([])
  const [total,setTotal] = useState(0)
  const [page,setPage] = useState(1)
  const [search,setSearch] = useState('')
  const pageSize = 10

  const load = async () => {
    const res = await api.get('/employees', { params: { page, pageSize, search, status: 'all' } })
    setData(res.data.data); setTotal(res.data.total)
  }

  useEffect(()=>{ load() }, [page, search])

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xl font-semibold">Employees</h2>
        <input className="input max-w-xs" placeholder="Search by name..." value={search} onChange={e=>{setPage(1);setSearch(e.target.value)}} />
      </div>
      <table className="w-full text-left">
        <thead><tr className="border-b"><th className="py-2">ID</th><th>Name</th><th>Email</th><th>Status</th><th></th></tr></thead>
        <tbody>
          {data.map(e => (
            <tr key={e._id} className="border-b">
              <td className="py-2">{e._empid}</td>
              <td>{e.user?.name}</td>
              <td>{e.user?.email}</td>
              <td>{e.active?'Active':'Inactive'}</td>
              <td><Link to={`/employees/${e._id}`} className="link">View</Link></td>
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
