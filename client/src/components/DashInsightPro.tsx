import { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import LoadingScreen from './LoadingScreen';
import AuthModal from './AuthModal';
import ParticipantDashboard from './ParticipantDashboard';
import EventsDashboard from './EventsDashboard';
import AdminDashboard from './AdminDashboard';
import { useLocalStorage } from '@/hooks/useLocalStorage';

export default function DashInsightPro() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentDashboard, setCurrentDashboard] = useState<'gateway' | 'events' | 'admin'>('gateway');
  const [theme, setTheme] = useLocalStorage('theme', 'dark');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [user, setUser] = useLocalStorage('user', null);
  const [userRole, setUserRole] = useLocalStorage('userRole', 'participant');

  useEffect(() => {
    // Apply theme to documentElement for persistence
    if (theme === 'light') {
      document.documentElement.classList.add('light-theme');
      document.body.classList.add('light-theme');
    } else {
      document.documentElement.classList.remove('light-theme');
      document.body.classList.remove('light-theme');
    }
  }, [theme]);

  useEffect(() => {
    // Loading screen
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  };

  const handleLogin = (userData: any) => {
    setUser(userData);
    setUserRole(userData.role);
    setIsAuthModalOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
    setUserRole('participant');
    setCurrentDashboard('gateway');
  };

  const renderDashboard = () => {
    switch (currentDashboard) {
      case 'gateway':
        return <ParticipantDashboard />;
      case 'events':
        return <EventsDashboard />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <ParticipantDashboard />;
    }
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen">
      {/* Background Animation */}
      <div className="bg-animation"></div>
      
      {/* Navbar */}
      <Navbar
        theme={theme}
        onThemeToggle={toggleTheme}
        user={user}
        userRole={userRole}
        onRoleChange={setUserRole}
        onLoginClick={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
      />

      {/* Sidebar */}
      <Sidebar
        currentDashboard={currentDashboard}
        onDashboardChange={setCurrentDashboard}
        userRole={userRole}
      />

      {/* Main Content */}
      <main className="ml-60 mt-16 p-8">
        {renderDashboard()}
      </main>

      {/* Voice Assistant */}
      <div 
        className="fixed bottom-8 right-8 w-15 h-15 rounded-full flex items-center justify-center cursor-pointer z-50 transition-all duration-300 hover:scale-110"
        style={{
          background: 'linear-gradient(135deg, var(--primary), var(--accent))',
          boxShadow: 'var(--glow-strong)',
        }}
        title="Voice Assistant (Coming Soon)"
      >
        <i className="fas fa-microphone text-xl voice-assistant"></i>
      </div>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={handleLogin}
      />
    </div>
  );
}
