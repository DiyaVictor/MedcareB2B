import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  BarChart3,
  Users,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Heart,
} from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { useAuthStore } from '../../store/authStore';
import { logout } from '../../services/firebase';

const NAV_ITEMS = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/patients', icon: Users, label: 'Patients' },
];

export default function Sidebar() {
  const { sidebarOpen, toggleSidebar } = useAppStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <aside
      className={`relative flex flex-col bg-[#0f172a] text-white transition-all duration-300 ease-in-out ${
        sidebarOpen ? 'w-64' : 'w-16'
      } min-h-screen flex-shrink-0`}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/10">
        <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-blue-500 flex-shrink-0">
          <Heart className="w-5 h-5 text-white" />
        </div>
        {sidebarOpen && (
          <div className="overflow-hidden">
            <p className="text-white font-bold text-sm leading-tight">MedCare</p>
            <p className="text-blue-400 text-xs">B2B Healthcare</p>
          </div>
        )}
      </div>

      {/* Toggle button */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-16 w-6 h-6 bg-[#0f172a] border border-white/20 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors z-10"
      >
        {sidebarOpen ? (
          <ChevronLeft className="w-3 h-3 text-white" />
        ) : (
          <ChevronRight className="w-3 h-3 text-white" />
        )}
      </button>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1">
        {sidebarOpen && (
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-2 mb-3">
            Main Menu
          </p>
        )}
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-2 py-2.5 rounded-lg transition-all duration-150 group ${
                isActive
                  ? 'bg-blue-500 text-white'
                  : 'text-slate-400 hover:bg-white/10 hover:text-white'
              } ${!sidebarOpen ? 'justify-center' : ''}`
            }
            title={!sidebarOpen ? label : undefined}
          >
            <Icon className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && <span className="text-sm font-medium">{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* User info + logout */}
      <div className="border-t border-white/10 p-3 space-y-2">
        {sidebarOpen && user && (
          <div className="flex items-center gap-3 px-2 py-2 rounded-lg bg-white/5">
            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
              <span className="text-xs font-bold text-white">
                {(user.displayName || user.email || 'U')[0].toUpperCase()}
              </span>
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-medium text-white truncate">
                {user.displayName || 'Admin User'}
              </p>
              <p className="text-xs text-slate-400 truncate">{user.email}</p>
            </div>
          </div>
        )}
        <button
          onClick={handleLogout}
          className={`flex items-center gap-3 w-full px-2 py-2 rounded-lg text-slate-400 hover:bg-red-500/20 hover:text-red-400 transition-colors ${
            !sidebarOpen ? 'justify-center' : ''
          }`}
          title={!sidebarOpen ? 'Logout' : undefined}
        >
          <LogOut className="w-4 h-4 flex-shrink-0" />
          {sidebarOpen && <span className="text-sm">Logout</span>}
        </button>
      </div>
    </aside>
  );
}
