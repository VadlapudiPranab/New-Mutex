import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { toast } from 'react-toastify'

const StudentLogin = () => {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    if (!email || !password) {
      toast.warning('Enter email and password')
      return
    }

    setLoading(true)

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    setLoading(false)

    if (error) {
      toast.error('Invalid credentials')
      return
    }

    // 🔐 Role validation
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', data.user.id)
      .single()

    if (profileError || profile?.role !== 'student') {
      await supabase.auth.signOut()
      toast.error('Student access only')
      return
    }

    toast.success('Student login successful')
    navigate('/student/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50">
      <div className="w-[400px] bg-white p-8 rounded-xl shadow-lg">

        <h2 className="text-2xl font-semibold text-center mb-6">
         👤 Student Login
        </h2>

        <input
          type="email"
          placeholder="Student Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-2 rounded mb-6"
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-stone-800 text-white p-2 rounded hover:bg-stone-900"
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>

      </div>
    </div>
  )
}

export default StudentLogin
