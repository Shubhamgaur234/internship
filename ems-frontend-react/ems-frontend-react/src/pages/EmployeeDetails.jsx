import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api/axios.js'

export default function EmployeeDetails() {
  const { id } = useParams()
  const [emp,setEmp] = useState(null)

  useEffect(()=>{
    (async()=>{
      const res = await api.get(`/employees/${id}`)
      setEmp(res.data)
    })()
  },[id])

  if (!emp) return <div className="card">Loading...</div>

  return (
    <div className="card space-y-2">
      <h2 className="text-xl font-semibold">Employee Details</h2>
      <div><span className="font-medium">EmpID:</span> {emp._empid}</div>
      <div><span className="font-medium">Name:</span> {emp.user?.name}</div>
      <div><span className="font-medium">Email:</span> {emp.user?.email}</div>
      <div><span className="font-medium">Mobile:</span> {emp.mobile || '-'}</div>
      <div><span className="font-medium">Address:</span> {emp.address || '-'}</div>
      <div><span className="font-medium">Remaining Leave:</span> {emp.remainingLeave}</div>
      <div><span className="font-medium">Status:</span> {emp.active?'Active':'Inactive'}</div>
    </div>
  )
}
