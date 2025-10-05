import { useState } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (userData: any) => void;
}

export default function AuthModal({ isOpen, onClose, onLogin }: AuthModalProps) {
  const [isSignup, setIsSignup] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    role: 'participant',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.email && formData.password) {
      // Mock authentication - in a real app, this would call the API
      const userData = {
        id: Date.now().toString(),
        email: formData.email,
        name: formData.name || formData.email.split('@')[0],
        role: formData.role,
        xp: 2450,
        skills: [],
      };
      
      onLogin(userData);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 backdrop-blur-sm">
      <div 
        className="w-full max-w-md mx-4 rounded-3xl p-8 relative"
        style={{
          background: 'var(--background-secondary)',
          border: '1px solid var(--border)',
        }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
          style={{
            background: 'var(--background-tertiary)',
            color: 'var(--text-primary)',
          }}
          data-testid="close-auth-modal"
        >
          <X className="w-4 h-4" />
        </button>

        <h2 
          className="text-2xl font-bold mb-6"
          style={{ color: 'var(--primary)' }}
        >
          {isSignup ? 'Create Account' : 'Welcome to DashInsightPro'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {isSignup && (
            <div>
              <Label htmlFor="name" className="text-sm font-medium">Full Name</Label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="Enter your full name"
                className="mt-2"
                data-testid="input-name"
              />
            </div>
          )}

          <div>
            <Label htmlFor="email" className="text-sm font-medium">Email</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder="Enter your email"
              className="mt-2"
              required
              data-testid="input-email"
            />
          </div>

          <div>
            <Label htmlFor="password" className="text-sm font-medium">Password</Label>
            <Input
              id="password"
              type="password"
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              placeholder="Enter your password"
              className="mt-2"
              required
              data-testid="input-password"
            />
          </div>

          <div>
            <Label htmlFor="role" className="text-sm font-medium">Role</Label>
            <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
              <SelectTrigger className="mt-2" data-testid="select-role">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="participant">Participant</SelectItem>
                <SelectItem value="admin">Organizer</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            className="w-full mb-4 btn-primary"
            data-testid="button-submit"
          >
            {isSignup ? 'Create Account' : 'Login'}
          </Button>

          <Button
            type="button"
            variant="secondary"
            className="w-full"
            onClick={() => setIsSignup(!isSignup)}
            data-testid="button-toggle-signup"
          >
            {isSignup ? 'Already have an account? Login' : 'Create Account'}
          </Button>
        </form>
      </div>
    </div>
  );
}
