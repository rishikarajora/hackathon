import { Bell, Sun, Moon, User } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  theme: string;
  onThemeToggle: () => void;
  user: any;
  userRole: string;
  onRoleChange: (role: string) => void;
  onLoginClick: () => void;
  onLogout: () => void;
}

export default function Navbar({ 
  theme, 
  onThemeToggle, 
  user, 
  userRole, 
  onRoleChange, 
  onLoginClick,
  onLogout 
}: NavbarProps) {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { title: "New Hackathon Alert", time: "2 hours ago" },
    { title: "Team Request Received", time: "5 hours ago" },
    { title: "Event Reminder", time: "1 day ago" }
  ];

  return (
    <>
      <nav 
        className="fixed top-0 left-0 right-0 h-16 flex items-center justify-between px-8 z-50 glass-card"
        style={{ 
          backdropFilter: 'blur(10px)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)' 
        }}
      >
        <div className="flex items-center gap-4">
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold"
            style={{
              background: 'linear-gradient(135deg, var(--primary), var(--accent))',
              boxShadow: 'var(--glow)',
              animation: 'logoFloat 3s ease-in-out infinite',
            }}
          >
            D
          </div>
          <h1 
            className="text-2xl font-bold"
            style={{
              background: 'linear-gradient(135deg, var(--primary), var(--accent))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            DashInsightPro
          </h1>
        </div>

        <div className="flex items-center gap-6">
          <select
            value={userRole}
            onChange={(e) => onRoleChange(e.target.value)}
            className="px-4 py-2 rounded-lg border transition-all duration-300 font-medium"
            style={{
              background: 'var(--background-secondary)',
              borderColor: 'var(--border)',
              color: 'var(--text-primary)',
            }}
            data-testid="role-selector"
          >
            <option value="participant">Participant</option>
            <option value="admin">Organizer</option>
          </select>

          <button
            onClick={onThemeToggle}
            className="w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 hover:scale-110"
            style={{
              background: 'var(--background-secondary)',
              borderColor: 'var(--border)',
            }}
            data-testid="theme-toggle"
          >
            {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>

          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 hover:scale-110 relative"
              style={{
                background: 'var(--background-secondary)',
                borderColor: 'var(--border)',
              }}
              data-testid="notification-button"
            >
              <Bell className="w-5 h-5" />
              <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-xs font-bold text-white bg-red-500">
                3
              </div>
            </button>

            {showNotifications && (
              <div 
                className="absolute top-12 right-0 w-80 rounded-2xl shadow-2xl max-h-96 overflow-y-auto z-50"
                style={{
                  background: 'var(--background-secondary)',
                  border: '1px solid var(--border)',
                }}
              >
                <div className="p-4 border-b font-semibold" style={{ borderColor: 'var(--border)' }}>
                  Notifications
                </div>
                {notifications.map((notif, index) => (
                  <div
                    key={index}
                    className="p-4 border-b cursor-pointer transition-colors duration-200 hover:bg-opacity-50"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <div className="font-medium mb-1">{notif.title}</div>
                    <div className="text-sm opacity-60">{notif.time}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={user ? onLogout : onLoginClick}
            className="w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 hover:scale-110"
            style={{
              background: user ? 'var(--primary)' : 'var(--background-secondary)',
              borderColor: 'var(--border)',
              color: user ? 'var(--background)' : 'var(--text-primary)',
            }}
            data-testid="user-button"
          >
            <User className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Click outside to close notifications */}
      {showNotifications && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowNotifications(false)}
        />
      )}
    </>
  );
}
