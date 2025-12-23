import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { toast } from 'react-toastify'

const FacultyLogin = () => {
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

    if (profileError || profile?.role !== 'faculty') {
      await supabase.auth.signOut()
      toast.error('Faculty access only')
      return
    }

    toast.success('Faculty login successful')
    navigate('/faculty/dashboard')
  }

  return (
    <div>
        <div className="h-[69px] w-full bg-stone-800 flex items-center px-4">
        <div className="flex-1" />
        <div className="flex-1 text-center">
          <span className="text-stone-200 text-3xl font-semibold mr-8">
            🛡️MuTeX
          </span>
           <div className="text-stone-400 text-sm">Faculty Portal</div>
        </div>
        <div className="flex-1" />
      </div>
    <div className="h-[590px] flex items-center justify-center bg-stone-50">
      <div className="w-[440px] h-[500px] bg-white p-8 rounded-xl shadow-lg">

        <h2 className="text-2xl font-semibold text-center mb-4">
          👤MuTeX Faculty Login
        </h2>
        <div className='text-stone-950 text-sm text-center'>Welcome to MuTeX | Digital Campus Ecosystem</div> 
        <div className='text-stone-950 text-sm text-center mb-6'>Login to your account to access your MRUH portal</div>    
           <div>E-mail or Username<span className='text-red-500'>*</span>:</div>
        <input
          type="email"
          placeholder="Faculty Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-2 rounded mb-6"
        />
        <div>Password<span className='text-red-500'>*</span>:</div>
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-2 rounded mb-10"
        />
       
        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-stone-800 text-white p-2 rounded hover:bg-stone-900"
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
         <div className='text-center mt-7'>or</div>
        <div className='text-center'>forgot password? <a href="/reset-password" className="text-stone-800 font-semibold">Reset</a></div> 
        </div>
        
      </div>
       <footer className="w-full py-6 border-t border-stone-300 bg-stone-200">
        <div className="text-center text-sm text-stone-800">
          © 2026 <span className="font-semibold">MuTeX</span>. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default FacultyLogin
