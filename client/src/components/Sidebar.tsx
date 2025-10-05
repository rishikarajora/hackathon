import { Home, Calendar, Settings, Cog } from 'lucide-react';

interface SidebarProps {
  currentDashboard: string;
  onDashboardChange: (dashboard: 'gateway' | 'events' | 'admin') => void;
  userRole: string;
}

export default function Sidebar({ currentDashboard, onDashboardChange, userRole }: SidebarProps) {
  const menuItems = [
    { id: 'gateway', label: 'Home', icon: Home },
    { id: 'events', label: 'Events', icon: Calendar },
    ...(userRole === 'admin' ? [{ id: 'admin', label: 'Admin Panel', icon: Cog }] : []),
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside 
      className="fixed top-16 left-0 w-60 h-[calc(100vh-4rem)] p-8 z-40"
      style={{
        background: 'var(--glass-bg)',
        backdropFilter: 'blur(10px)',
        borderRight: '1px solid var(--glass-border)',
      }}
    >
      <ul className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentDashboard === item.id;
          
          return (
            <li key={item.id}>
              <button
                onClick={() => {
                  if (item.id !== 'settings') {
                    onDashboardChange(item.id as 'gateway' | 'events' | 'admin');
                  }
                }}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 text-left ${
                  isActive 
                    ? 'text-white transform translate-x-1' 
                    : 'hover:transform hover:translate-x-1'
                }`}
                style={{
                  background: isActive 
                    ? 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)'
                    : 'transparent',
                  color: isActive ? 'var(--background)' : 'var(--text-secondary)',
                  boxShadow: isActive ? 'var(--glow)' : 'none',
                }}
                data-testid={`nav-${item.id}`}
              >
                <Icon className="w-6 h-6" />
                <span className="font-medium">{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
