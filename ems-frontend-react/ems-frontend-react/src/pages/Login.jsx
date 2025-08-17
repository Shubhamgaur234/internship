import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useAuth } from '../hooks/useAuth.js'
import { useNavigate, Link } from 'react-router-dom'

const schema = yup.object({
  email: yup.string().email().required(),
  password: yup.string().required(),
  remember: yup.boolean()
})

export default function Login() {
  const { login } = useAuth()
  const nav = useNavigate()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: yupResolver(schema) })

  const onSubmit = async (values) => {
    await login(values.email, values.password, values.remember)
    nav('/')
  }

  return (
    <div className="max-w-md mx-auto card">
      <h2 className="text-xl font-semibold mb-4">Login</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <div>
          <label className="block mb-1">Email</label>
          <input className="input" {...register('email')} />
          {errors.email && <p className="text-red-600 text-sm">{errors.email.message}</p>}
        </div>
        <div>
          <label className="block mb-1">Password</label>
          <input type="password" className="input" {...register('password')} />
          {errors.password && <p className="text-red-600 text-sm">{errors.password.message}</p>}
        </div>
        <label className="flex items-center gap-2">
          <input type="checkbox" {...register('remember')} /> Remember me
        </label>
        <button className="btn w-full" disabled={isSubmitting}>{isSubmitting?'Signing in...':'Sign in'}</button>
      </form>
      
      <div className="mt-4 text-center">
        <p className="text-gray-600">
          Don't have an account?{' '}
          <Link to="/signup" className="text-blue-600 hover:underline">
            Sign up here
          </Link>
        </p>
      </div>
    </div>
  )
}
