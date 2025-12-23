import { useState } from 'react'
import { supabase } from "../lib/supabaseClient";
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const MFAVerify = () => {
  const [otp, setOtp] = useState('')
  const navigate = useNavigate()

  const handleVerify = async () => {
    if (otp.length !== 6) {
      toast.warning('Enter 6-digit OTP')
      return
    }

    const { data, error } = await supabase.auth.mfa.challengeAndVerify({
      code: otp
    })

    if (error) {
      toast.error('Invalid OTP')
    } else {
      toast.success('MFA verified')
      navigate('/dashboard')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50">
      <div className="bg-white p-6 rounded shadow w-[300px]">
        <h2 className="text-xl font-semibold mb-4 text-center">
          MFA Verification
        </h2>

        <input
          type="text"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter 6-digit OTP"
          className="border w-full p-2 rounded mb-4 text-center"
        />

        <button
          onClick={handleVerify}
          className="w-full bg-stone-800 text-white p-2 rounded"
        >
          Verify
        </button>
      </div>
    </div>
  )
}

export default MFAVerify
