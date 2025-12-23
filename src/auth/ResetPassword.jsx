import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useNavigate } from 'react-router-dom'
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

const ResetPassword = () => {
  const navigate = useNavigate()

  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [capsLockOn, setCapsLockOn] = useState(false)

  useEffect(() => {
    // 🔐 Listen for password recovery session
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event) => {
        if (event === 'PASSWORD_RECOVERY') {
          setLoading(false)
        }
      }
    )

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [])

  const handleReset = async () => {
    if (!password || !confirmPassword) {
      toast.warning('Please fill all fields')
      return
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match')
      return
    }

    const { error } = await supabase.auth.updateUser({ password })

    if (error) {
      toast.error(error.message)
    } else {
      toast.success('Password updated successfully')
      navigate('/')
    }
  }

  if (loading) {
    return <div className="p-10 text-xl">Verifying reset link...</div>
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50">
      <div className="w-[350px] bg-white p-6 rounded-lg shadow">

        <h2 className="text-xl font-semibold mb-4 text-center">
          Reset Password
        </h2>

        {/* New Password */}
        <div className="relative mb-2">
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="New password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyUp={(e) => setCapsLockOn(e.getModifierState('CapsLock'))}
            className="border w-full p-2 rounded pr-10"
          />

          {/* 👁️ Eye Toggle */}
          <span
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-stone-600"
          >
            {showPassword ? '🙈' : '👁️'}
          </span>
        </div>

        {/* Confirm Password */}
        <input
          type={showPassword ? 'text' : 'password'}
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="border w-full p-2 rounded mb-2"
        />

        {/* ⚠️ Caps Lock Warning */}
        {capsLockOn && (
          <p className="text-sm text-red-600 mb-1">
            ⚠️ Caps Lock is ON
          </p>
        )}

        {/* 🔐 Password Strength */}
        {password && (
          <p className="text-sm mb-3">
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

        <button
          onClick={handleReset}
          className="w-full bg-stone-800 text-white p-2 rounded hover:bg-stone-900 transition"
        >
          Update Password
        </button>

      </div>
    </div>
  )
}

export default ResetPassword
