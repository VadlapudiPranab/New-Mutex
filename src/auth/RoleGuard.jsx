import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { toast } from 'react-toastify'

const RoleGuard = ({ allowedRole, children }) => {
  const [loading, setLoading] = useState(true)
  const [authorized, setAuthorized] = useState(false)

  useEffect(() => {
    const checkRole = async () => {
      const {
        data: { session }
      } = await supabase.auth.getSession()

      if (!session) {
        setLoading(false)
        return
      }

      const { data, error } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', session.user.id)
        .single()

      if (error || !data) {
        toast.error('Profile not found')
        setLoading(false)
        return
      }

      if (data.role !== allowedRole) {
        toast.error('Unauthorized access')
        setLoading(false)
        return
      }

      setAuthorized(true)
      setLoading(false)
    }

    checkRole()
  }, [allowedRole])

  if (loading) return null

  if (!authorized) {
    return <Navigate to="/admin/login" replace />
  }

  return children
}

export default RoleGuard
