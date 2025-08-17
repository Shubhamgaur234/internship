import { useEffect, useState } from 'react'
import { useAuth } from '../hooks/useAuth.js'
import api from '../api/axios.js'

export default function Profile() {
  const { user } = useAuth()
  const [emp, setEmp] = useState(null)
  const [form, setForm] = useState({ 
    mobile: '', 
    address: '', 
    addressType: 'home', 
    photoUrl: '' 
  })
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    loadProfile()
  }, [])

  const loadProfile = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await api.get('/employees/me')
      setEmp(response.data)
      setForm({
        mobile: response.data.mobile || '',
        address: response.data.address || '',
        addressType: response.data.addressType || 'home',
        photoUrl: response.data.photoUrl || ''
      })
    } catch (err) {
      setError('Failed to load profile: ' + (err.response?.data?.message || err.message))
    } finally {
      setLoading(false)
    }
  }

  const onSave = async () => {
    if (!emp) return
    
    try {
      setSaving(true)
      setError('')
      setSuccess('')
      
      const response = await api.patch('/employees/${emp._id}', form)
      setEmp(response.data)
      setSuccess('Profile updated successfully!')
      
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError('Failed to update profile: ' + (err.response?.data?.message || err.message))
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="card">
        <div className="flex justify-center items-center h-32">
          <div className="text-gray-600">Loading profile...</div>
        </div>
      </div>
    )
  }

  if (!emp) {
    return (
      <div className="card">
        <div className="text-red-600 text-center">
          Failed to load profile. Please try refreshing the page.
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card space-y-6">
        <div className="border-b pb-4">
          <h2 className="text-2xl font-semibold text-gray-800">My Profile</h2>
          <p className="text-gray-600 mt-1">Update your personal information</p>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-medium text-gray-700 mb-3">Account Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Name</label>
              <div className="text-gray-900">{user?.name || emp.user?.name || 'N/A'}</div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
              <div className="text-gray-900">{user?.email || emp.user?.email || 'N/A'}</div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Role</label>
              <div className="text-gray-900 capitalize">{user?.role || emp.user?.role || 'N/A'}</div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Employee ID</label>
              <div className="text-gray-900">{emp._empid || 'N/A'}</div>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}
        
        {success && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
            {success}
          </div>
        )}

        <div className="space-y-4">
          <h3 className="font-medium text-gray-700">Personal Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">Mobile Number</label>
              <input 
                type="tel" 
                className="input" 
                value={form.mobile} 
                onChange={e => setForm(f => ({ ...f, mobile: e.target.value }))}
                placeholder="Enter mobile number"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">Address Type</label>
              <select 
                className="input" 
                value={form.addressType} 
                onChange={e => setForm(f => ({ ...f, addressType: e.target.value }))}
              >
                <option value="home">Home</option>
                <option value="office">Office</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">Address</label>
            <textarea 
              className="input" 
              rows="3"
              value={form.address} 
              onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
              placeholder="Enter your address"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">Photo URL</label>
            <input 
              type="url" 
              className="input" 
              value={form.photoUrl} 
              onChange={e => setForm(f => ({ ...f, photoUrl: e.target.value }))}
              placeholder="Enter photo URL (optional)"
            />
          </div>
        </div>

        <div className="flex gap-3 pt-4 border-t">
          <button 
            className="btn flex-1" 
            onClick={onSave} 
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
          
          <button 
            className="btn btn-outline" 
            onClick={loadProfile}
            disabled={saving}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}