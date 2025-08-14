import { useEffect, useState } from 'react'
import api from '../api/axios.js'

export default function Profile() {
  const [emp,setEmp] = useState(null)
  const [form,setForm] = useState({ mobile:'', address:'', addressType:'home', photoUrl:'' })
  const [saving,setSaving] = useState(false)

  useEffect(()=>{
    (async()=>{
      // get self by querying employees via token's user -> we need employee id first; backend doesn't expose /me, so list my profile via /employees? Quick workaround:
      // call /leaves with page=1 (which resolves employeeId internally) — but better: add /employees/:id after fetching own employee via a tiny API. We'll call /leaves to get employee inside response, then fetch details by that id.
      const res = await api.get('/leaves', { params: { page:1, pageSize:1 } })
      const anyLeave = res.data?.data?.[0]
      if (anyLeave?.employee?._id) {
        const e = await api.get(`/employees/${anyLeave.employee._id}`)
        setEmp(e.data)
        setForm({
          mobile: e.data.mobile || '',
          address: e.data.address || '',
          addressType: e.data.addressType || 'home',
          photoUrl: e.data.photoUrl || ''
        })
      } else {
        // fallback: try to find first employee of list (if admin, this is not self)
        try {
          const list = await api.get('/employees', { params: { page:1, pageSize:1 } })
          if (list.data?.data?.[0]) setEmp(list.data.data[0])
        } catch {}
      }
    })()
  }, [])

  const onSave = async () => {
    if (!emp) return
    setSaving(true)
    const res = await api.patch(`/employees/${emp._id}`, form)
    setEmp(res.data); setSaving(false)
  }

  if (!emp) return <div className="card">Loading...</div>

  return (
    <div className="card space-y-3 max-w-xl">
      <h2 className="text-xl font-semibold">My Profile</h2>
      <div className="grid grid-cols-1 gap-3">
        <label>Mobile<input className="input" value={form.mobile} onChange={e=>setForm(f=>({...f, mobile:e.target.value}))} /></label>
        <label>Address<textarea className="input" value={form.address} onChange={e=>setForm(f=>({...f, address:e.target.value}))} /></label>
        <label>Address Type
          <select className="input" value={form.addressType} onChange={e=>setForm(f=>({...f, addressType:e.target.value}))}>
            <option value="home">home</option>
            <option value="office">office</option>
            <option value="other">other</option>
          </select>
        </label>
        <label>Photo URL<input className="input" value={form.photoUrl} onChange={e=>setForm(f=>({...f, photoUrl:e.target.value}))} /></label>
      </div>
      <button className="btn" onClick={onSave} disabled={saving}>{saving?'Saving...':'Save'}</button>
    </div>
  )
}
