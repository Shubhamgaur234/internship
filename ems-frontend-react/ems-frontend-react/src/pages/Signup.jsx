import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useAuth } from '../hooks/useAuth.js'
import { useNavigate, Link } from 'react-router-dom'
import { useState } from 'react'

const schema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  confirmPassword: yup.string().oneOf([yup.ref('password'), null], 'Passwords must match').required('Confirm password is required')
})

export default function Signup() {
  const { login } = useAuth()
  const nav = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(schema) })

  const onSubmit = async (values) => {
    setIsSubmitting(true)
    setError('')
    
    try {
      // Signup the user
      const response = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          password: values.password
        })
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || 'Signup failed')
      }

      // Auto-login after successful signup
      await login(values.email, values.password, false)
      nav('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-md mx-auto card">
      <h2 className="text-xl font-semibold mb-4">Sign Up</h2>
      <p className="text-gray-600 mb-4">Create your employee account</p>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <div>
          <label className="block mb-1">Full Name</label>
          <input className="input" {...register('name')} placeholder="Enter your full name" />
          {errors.name && <p className="text-red-600 text-sm">{errors.name.message}</p>}
        </div>
        
        <div>
          <label className="block mb-1">Email</label>
          <input className="input" {...register('email')} placeholder="Enter your email" />
          {errors.email && <p className="text-red-600 text-sm">{errors.email.message}</p>}
        </div>
        
        <div>
          <label className="block mb-1">Password</label>
          <input type="password" className="input" {...register('password')} placeholder="Enter password" />
          {errors.password && <p className="text-red-600 text-sm">{errors.password.message}</p>}
        </div>
        
        <div>
          <label className="block mb-1">Confirm Password</label>
          <input type="password" className="input" {...register('confirmPassword')} placeholder="Confirm password" />
          {errors.confirmPassword && <p className="text-red-600 text-sm">{errors.confirmPassword.message}</p>}
        </div>
        
        <button className="btn w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Creating account...' : 'Sign Up'}
        </button>
      </form>
      
      <div className="mt-4 text-center">
        <p className="text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  )
} 