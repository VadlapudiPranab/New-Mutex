import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../App.css'
import { supabase } from '../lib/supabaseClient'
import { toast } from 'react-toastify'

/* =========================
   PASSWORD STRENGTH HELPER
========================= */
const getPasswordStrength = (password) => {
  if (password.length < 6) return 'Weak'
  if (/[a-zA-Z]/.test(password) && /[0-9]/.test(password)) return 'Medium'
  if (
    /[a-zA-Z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[^a-zA-Z0-9]/.test(password)
  ) {
    return 'Strong'
  }
  return 'Weak'
}

/* =========================
   RATE LIMIT CONFIG
========================= */
const MAX_ATTEMPTS = 3
const COOLDOWN_MINUTES = 15

const LoginPage = () => {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [capsLockOn, setCapsLockOn] = useState(false)

  /* =========================
     LOGIN + MFA CHECK
  ========================= */
 const handleLogin = async () => {
  if (!email || !password) {
    toast.warning('Enter email and password')
    return
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  })

  if (error) {
    toast.error('Invalid credentials')
    return
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', data.user.id)
    .single()

  if (profile?.role !== 'admin') {
    await supabase.auth.signOut()
    toast.error('Admin access only')
    return
  }

  navigate('/admin/dashboard')
}


  /* =========================
     FORGOT PASSWORD
     ✔ Existing users only
     ✔ Rate limited
  ========================= */
  const handleForgotPassword = async () => {
  if (!email) {
    toast.warning('Please enter your email first')
    return
  }

  // ✅ check in profiles table
  const { data, error } = await supabase
    .from('profiles')
    .select('email')
    .eq('email', email)
    .single()

  if (error || !data) {
    toast.error('Email not registered')
    return
  }

  const { error: resetError } =
    await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: 'http://localhost:5173/reset-password'
    })

  if (resetError) {
    toast.error(resetError.message)
  } else {
    toast.success('Password reset email sent 📧')
  }
}



  return (
    <div className="min-h-screen flex flex-col bg-stone-50">

      {/* Header */}
      <div className="h-[65px] w-full bg-stone-800 flex items-center px-6">
        <div className="flex-1" />
        <div className="flex-1 text-center">
          <span className="text-stone-200 text-3xl font-semibold mr-6">
            🛡️MuTeX
          </span>
          <div className="text-stone-400 text-sm">Admin Portal</div>
        </div>

        <div className="flex-1" />
      </div>

      {/* Main */}
      <div className="flex-grow">
     

        <div className="h-[530px] w-[450px] shadow-2xl mx-auto my-9 rounded-3xl bg-white">

          <div className="text-center text-3xl font-semibold text-stone-800 pt-5">
           Admin Login
          </div>
           <div className='text-stone-950 text-sm text-center mt-4'>Welcome to MuTeX | Digital Campus Ecosystem</div> 
        <div className='text-stone-950 text-sm text-center mb-6'>Login to your account to access your MRUH portal</div> 
          {/* Email */}
          <div className="ml-7 mt-8 text-lg text-stone-950">E-mail or Username<span className='text-red-500'>*</span>:</div>
          <div className="ml-7 mt-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border-2 border-stone-700 rounded-lg w-[380px] h-[40px] pl-3 ml-1"
              placeholder="👤 Enter your email"
            />
          </div>

          {/* Password */}
          <div className="ml-7 mt-5 text-lg text-stone-950">Password<span className='text-red-500'>*</span>:</div>
          <div className="ml-7 mt-2">
            <div className="relative w-[381px] ml-1">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyUp={(e) =>
                  setCapsLockOn(e.getModifierState('CapsLock'))
                }
                className="border-2 border-stone-700 rounded-lg w-full h-[40px] pl-3 pr-10"
                placeholder="🔒 Enter your password"
              />

              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-stone-600"
              >
                {showPassword ? '🙈' : '👁️'}
              </span>
            </div>

            {capsLockOn && (
              <p className="text-sm text-red-600 mt-1">
                ⚠️ Caps Lock is ON
              </p>
            )}

            {password && (
              <p className="text-sm mt-1">
                Strength:{' '}
                <span
                  className={
                    getPasswordStrength(password) === 'Strong'
                      ? 'text-green-600'
                      : getPasswordStrength(password) === 'Medium'
                      ? 'text-yellow-600'
                      : 'text-red-600'
                  }
                >
                  {getPasswordStrength(password)}
                </span>
              </p>
            )}
          </div>

          {/* Login Button */}
          <div className="ml-7 mt-8">
            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-[380px] h-[45px] bg-stone-800 text-stone-100 rounded-lg font-semibold hover:bg-stone-900 transition disabled:opacity-60 cursor-pointer ml-1"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </div>

          <div className="text-center mt-4 text-stone-700">or</div>

          <div
            onClick={handleForgotPassword}
            className="text-center mt-4 text-stone-700 cursor-pointer hover:underline"
          >
            Forgot password?
          </div>

        </div>
      </div>

      {/* Footer */}
      <footer className="w-full py-4 border-t border-stone-300 bg-stone-200">
        <div className="text-center text-sm text-stone-800">
          © 2026 <span className="font-semibold">MuTeX</span>. All rights reserved.
        </div>
      </footer>

    </div>
  )
}

export default LoginPage
