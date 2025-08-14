import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import api from '../api/axios.js'

const schema = yup.object({
  startDate: yup.string().required(),
  endDate: yup.string().required(),
  reason: yup.string().min(3).required()
})

export default function ApplyLeave() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({ resolver: yupResolver(schema) })

  const onSubmit = async (values) => {
    await api.post('/leaves', values)
    reset()
    alert('Leave applied')
  }

  return (
    <div className="max-w-md mx-auto card">
      <h2 className="text-xl font-semibold mb-4">Apply Leave</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <div>
          <label className="block mb-1">Start Date</label>
          <input type="date" className="input" {...register('startDate')} />
          {errors.startDate && <p className="text-red-600 text-sm">{errors.startDate.message}</p>}
        </div>
        <div>
          <label className="block mb-1">End Date</label>
          <input type="date" className="input" {...register('endDate')} />
          {errors.endDate && <p className="text-red-600 text-sm">{errors.endDate.message}</p>}
        </div>
        <div>
          <label className="block mb-1">Reason</label>
          <textarea className="input" rows="4" {...register('reason')} />
          {errors.reason && <p className="text-red-600 text-sm">{errors.reason.message}</p>}
        </div>
        <button className="btn w-full" disabled={isSubmitting}>{isSubmitting?'Submitting...':'Submit'}</button>
      </form>
    </div>
  )
}
