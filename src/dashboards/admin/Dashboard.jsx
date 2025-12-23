import React, { useState, useRef, useEffect } from 'react'
import {
  Users,
  GraduationCap,
  BookOpen,
  BarChart2,
  ClipboardList,
  Bell,
  MessageSquare,
  Settings,
  LogOut,
  User,
  Layers,
  FileText,
  Calendar,
  ChevronDown,
  ShieldAlert,
  ShieldCheck,
  School
} from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
  const navigate = useNavigate()

  /* ================= STATES ================= */
  const [openMenu, setOpenMenu] = useState(false)
  const [openNotifications, setOpenNotifications] = useState(false)
  const [openSection, setOpenSection] = useState(null)
  const dropdownRef = useRef(null)

  const notifications = [
    { id: 1, title: 'New student registered', time: '2 min ago', unread: true },
    { id: 2, title: 'Result published', time: '1 hour ago', unread: true },
    { id: 3, title: 'Attendance marked', time: 'Yesterday', unread: false }
  ]

  const unreadCount = notifications.filter(n => n.unread).length

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenMenu(false)
        setOpenNotifications(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/admin/login')
  }

  const toggleSection = (name) => {
    setOpenSection(openSection === name ? null : name)
  }

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">

      {/* ================= SIDEBAR ================= */}
      <aside className="w-64 bg-white border-r flex flex-col">
        <div className="h-16 flex items-center px-6 text-xl font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600">
          Mutex College
        </div>

        {/* SCROLLABLE MENU */}
        <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1 text-gray-700">

          <SidebarItem icon={<BarChart2 />} label="Dashboard" active />

          <SidebarAccordion icon={<Users />} label="Students" open={openSection === 'students'} onClick={() => toggleSection('students')}>
            <SubItem icon={<Users />} label="All Students" />
            <SubItem icon={<Users />} label="Add Student" />
            <SubItem icon={<ShieldAlert />} label="Blocked Students" />
          </SidebarAccordion>

          <SidebarAccordion icon={<GraduationCap />} label="Faculty" open={openSection === 'faculty'} onClick={() => toggleSection('faculty')}>
            <SubItem icon={<GraduationCap />} label="All Faculty" />
            <SubItem icon={<GraduationCap />} label="Add Faculty" />
            <SubItem icon={<ShieldCheck />} label="HODs" />
            <SubItem icon={<ShieldCheck />} label="Principals" />
          </SidebarAccordion>

          <SidebarAccordion icon={<Layers />} label="Departments" open={openSection === 'departments'} onClick={() => toggleSection('departments')}>
            <SubItem icon={<School />} label="All Departments" />
            <SubItem icon={<School />} label="Add Department" />
            <SubItem icon={<School />} label="Branches" />
          </SidebarAccordion>

          <SidebarAccordion icon={<BookOpen />} label="Subjects" open={openSection === 'subjects'} onClick={() => toggleSection('subjects')}>
            <SubItem icon={<BookOpen />} label="All Subjects" />
            <SubItem icon={<BookOpen />} label="Add Subject" />
            <SubItem icon={<FileText />} label="Units" />
          </SidebarAccordion>

          <SidebarAccordion icon={<ClipboardList />} label="Attendance" open={openSection === 'attendance'} onClick={() => toggleSection('attendance')}>
            <SubItem icon={<ClipboardList />} label="View Attendance" />
            <SubItem icon={<BarChart2 />} label="Reports" />
          </SidebarAccordion>

          <SidebarAccordion icon={<FileText />} label="Results" open={openSection === 'results'} onClick={() => toggleSection('results')}>
            <SubItem icon={<FileText />} label="All Results" />
            <SubItem icon={<FileText />} label="Publish Results" />
          </SidebarAccordion>

          <SidebarItem icon={<MessageSquare />} label="Chat" />

          <SidebarAccordion icon={<Bell />} label="Announcements" open={openSection === 'announcements'} onClick={() => toggleSection('announcements')}>
            <SubItem icon={<Bell />} label="All Announcements" />
            <SubItem icon={<Bell />} label="Create Announcement" />
            <SubItem icon={<Bell />} label="SMS Notifications" />
          </SidebarAccordion>

          <SidebarAccordion icon={<Calendar />} label="Academic" open={openSection === 'academic'} onClick={() => toggleSection('academic')}>
            <SubItem icon={<Calendar />} label="Sessions" />
            <SubItem icon={<FileText />} label="Regulations" />
            <SubItem icon={<Calendar />} label="Years & Semesters" />
          </SidebarAccordion>

          <SidebarItem icon={<FileText />} label="Logs" />
          <SidebarItem icon={<Settings />} label="Settings" />

        </nav>
      </aside>

      {/* ================= MAIN ================= */}
      <main className="flex-1 overflow-y-auto">

        {/* HEADER */}
        <header className="h-16 bg-white border-b flex items-center justify-between px-6">
          <h1 className="text-2xl font-semibold">Admin Dashboard</h1>

          <div className="flex items-center gap-6 relative" ref={dropdownRef}>
            <div className="relative">
              <Bell className="cursor-pointer" onClick={() => setOpenNotifications(!openNotifications)} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 text-xs bg-red-500 text-white rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </div>

            <div onClick={() => setOpenMenu(!openMenu)} className="flex items-center gap-2 cursor-pointer">
              <div className="text-right">
                <div className="text-sm font-semibold">System Administrator</div>
                <div className="text-xs text-gray-500">prabhas@mutex.edu</div>
              </div>
              <div className="w-9 h-9 bg-indigo-500 text-white rounded-full flex items-center justify-center font-semibold">
                S
              </div>
            </div>

            {openMenu && (
              <div className="absolute right-0 top-14 w-56 bg-white rounded-xl shadow-lg border">
                <button className="w-full px-4 py-2 flex gap-3 hover:bg-gray-100 text-sm">
                  <User size={16} /> Profile
                </button>
                <button className="w-full px-4 py-2 flex gap-3 hover:bg-gray-100 text-sm">
                  <Settings size={16} /> Settings
                </button>
                <button onClick={handleLogout} className="w-full px-4 py-2 flex gap-3 text-red-600 hover:bg-red-50 text-sm border-t">
                  <LogOut size={16} /> Logout
                </button>
              </div>
            )}
          </div>
        </header>

        {/* CONTENT */}
        <div className="p-6">
          <h2 className="text-3xl font-bold mb-1">Welcome back, System Administrator!</h2>
          <p className="text-gray-600 mb-6">Here's what's happening today.</p>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <StatCard title="Total Students" value="1,250" icon={<Users />} color="bg-blue-500" />
            <StatCard title="Total Faculty" value="85" icon={<GraduationCap />} color="bg-green-500" />
            <StatCard title="Subjects" value="120" icon={<BookOpen />} color="bg-purple-500" />
            <StatCard title="Departments" value="8" icon={<Layers />} color="bg-orange-500" />
            <StatCard title="Pending Results" value="15" icon={<ClipboardList />} color="bg-red-500" />
            <StatCard title="Active Users" value="342" icon={<BarChart2 />} color="bg-indigo-500" />
          </div>
        </div>
      </main>
    </div>
  )
}

/* ================= COMPONENTS ================= */

const SidebarItem = ({ icon, label, active }) => (
  <div className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer ${active ? 'bg-indigo-100 text-indigo-600' : 'hover:bg-gray-100'}`}>
    {icon} {label}
  </div>
)

const SidebarAccordion = ({ icon, label, open, onClick, children }) => (
  <div>
    <div onClick={onClick} className="flex justify-between items-center px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-100">
      <div className="flex gap-3">{icon} {label}</div>
      <ChevronDown className={`transition ${open ? 'rotate-180' : ''}`} size={18} />
    </div>
    {open && <div className="ml-8 space-y-1 mt-1">{children}</div>}
  </div>
)

const SubItem = ({ icon, label }) => (
  <div className="flex items-center gap-3 px-3 py-2 text-sm rounded-lg hover:bg-indigo-50 cursor-pointer">
    {icon} {label}
  </div>
)

const StatCard = ({ title, value, icon, color }) => (
  <div className="bg-white p-6 rounded-xl shadow">
    <div className="flex justify-between items-center">
      <div>
        <h4 className="text-gray-600">{title}</h4>
        <p className="text-3xl font-bold">{value}</p>
      </div>
      <div className={`w-10 h-10 rounded-full ${color} text-white flex items-center justify-center`}>
        {icon}
      </div>
    </div>
  </div>
)

export default Dashboard
