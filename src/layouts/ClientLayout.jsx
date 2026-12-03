import { useState } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, User, Megaphone, Car, MapPin, FileBarChart,
  FileText, CreditCard, LifeBuoy, LogOut, Menu, X, ChevronLeft
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const NAV = [
  { to: '/client', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/client/campaigns', label: 'My Campaigns', icon: Megaphone },
  { to: '/client/vehicles', label: 'Assigned Vehicles', icon: Car },
  { to: '/client/gps', label: 'GPS Tracking', icon: MapPin },
  { to: '/client/reports', label: 'Reports', icon: FileBarChart },
  { to: '/client/invoices', label: 'Invoices', icon: FileText },
  { to: '/client/payments', label: 'Payments', icon: CreditCard },
  { to: '/client/support', label: 'Support', icon: LifeBuoy },
  { to: '/client/profile', label: 'Profile', icon: User },
];

export default function ClientLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const currentTitle =
    NAV.find((i) => (i.end ? location.pathname === i.to : location.pathname.startsWith(i.to)))?.label || 'Overview';

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex bg-[#F3F6F7]">
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* Deep Petrol Blue Sidebar (matching Admin) */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 flex flex-col bg-[#0B2E38] text-white transition-all duration-200 border-r border-[#123F4A] ${
          collapsed ? 'w-20' : 'w-64'
        } ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-[#123F4A]">
          <div className="flex items-center gap-2.5 select-none">
            <div className="w-9 h-9 rounded-[10px] bg-[#123F4A] border border-[#64CDB5]/40 flex items-center justify-center">
              <span className="text-sm font-bold text-[#64CDB5]">eV</span>
            </div>
            {!collapsed && (
              <div className="leading-tight">
                <div className="text-[15px] font-semibold tracking-tight text-white">
                  eVijay <span className="text-[#64CDB5]">Ads</span>
                </div>
                <div className="text-[10px] text-[#9AA8AD] tracking-wide">Advertiser Portal</div>
              </div>
            )}
          </div>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex p-1.5 rounded-lg text-[#9AA8AD] hover:bg-[#123F4A] hover:text-white"
            title="Toggle Sidebar"
          >
            <ChevronLeft className={`w-4 h-4 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
          </button>
          <button onClick={() => setMobileOpen(false)} className="lg:hidden p-1.5 rounded-lg text-[#9AA8AD] hover:bg-[#123F4A]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                title={collapsed ? item.label : undefined}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-[10px] text-[13px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#123F4A] text-[#64CDB5] border-l-2 border-[#64CDB5]'
                      : 'text-slate-200/90 hover:bg-[#123F4A]/60 hover:text-white'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        <div className="p-3 border-t border-[#123F4A]">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-[10px] text-[13px] font-medium text-[#9AA8AD] hover:bg-[#123F4A] hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-[#E1E8EA] px-4 lg:px-6 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 rounded-lg text-[#24343A] hover:bg-[#F3F6F7]">
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <div className="text-[11px] text-[#6F8086]">eVijay Ads / Advertiser</div>
              <h1 className="text-sm font-semibold text-[#24343A]">{currentTitle}</h1>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#123F4A] text-[#64CDB5] flex items-center justify-center text-xs font-semibold">
              {user?.name?.charAt(0) || 'C'}
            </div>
            <div className="hidden sm:block text-[13px] font-semibold text-[#24343A]">{user?.name}</div>
          </div>
        </header>
        <main className="flex-1 p-6 overflow-x-hidden"><Outlet /></main>
      </div>
    </div>
  );
}
