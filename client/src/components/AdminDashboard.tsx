import { useState, useEffect, useRef } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import { PlusCircle, BarChart3, CheckSquare, Mail, Network, Bot, Users, AlertTriangle, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { GlassCard } from '@/components/ui/glass-card';
import { useQuery, useMutation } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { apiRequest } from '@/lib/queryClient';
import type { Event, InsertEvent } from '@shared/schema';

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Title, Tooltip, Legend, Filler);

export default function AdminDashboard() {
  const [eventForm, setEventForm] = useState({
    title: '',
    date: '',
    category: '',
    prize: '',
    description: '',
    location: '',
  });

  const { data: events = [], isLoading } = useQuery<Event[]>({
    queryKey: ['/api/events'],
  });

  const createEventMutation = useMutation({
    mutationFn: async (data: InsertEvent) => {
      const response = await apiRequest('POST', '/api/events', data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/events'] });
      setEventForm({
        title: '',
        date: '',
        category: '',
        prize: '',
        description: '',
        location: '',
      });
      alert('Event created successfully!');
    },
  });

  const handleEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventForm.title || !eventForm.date || !eventForm.category || !eventForm.prize) {
      alert('Please fill in all required fields');
      return;
    }

    const eventData: InsertEvent = {
      ...eventForm,
      tags: [eventForm.category.toUpperCase()],
      status: 'pending',
      imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop',
    };

    createEventMutation.mutate(eventData);
  };

  const handleInputChange = (field: string, value: string) => {
    setEventForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Chart data
  const registrationData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Registrations',
      data: [120, 190, 150, 220, 280, 350],
      borderColor: 'hsl(168, 100%, 50%)',
      backgroundColor: 'rgba(15, 255, 193, 0.1)',
      tension: 0.4,
      fill: true,
    }]
  };

  const categoryData = {
    labels: ['AI/ML', 'Web3', 'Sustainability', 'FinTech', 'HealthTech'],
    datasets: [{
      data: [30, 25, 20, 15, 10],
      backgroundColor: [
        'hsl(168, 100%, 50%)',
        'hsl(280, 80%, 60%)',
        'hsl(200, 80%, 60%)',
        'hsl(50, 80%, 60%)',
        'hsl(340, 80%, 60%)'
      ],
      borderWidth: 0,
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: 'hsl(0, 0%, 95%)',
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          color: 'hsl(0, 0%, 95%)',
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        }
      },
      x: {
        ticks: {
          color: 'hsl(0, 0%, 95%)',
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        }
      }
    }
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: 'hsl(0, 0%, 95%)',
          padding: 15,
        }
      }
    }
  };

  const eventStatusData = [
    { name: 'AI Healthcare Challenge', date: 'Dec 15, 2024', participants: 245, status: 'ongoing' },
    { name: 'Web3 Innovation Summit', date: 'Dec 20, 2024', participants: 189, status: 'pending' },
    { name: 'Climate Tech Sprint', date: 'Nov 28, 2024', participants: 312, status: 'completed' },
  ];

  const mentors = [
    { name: 'Dr. Sarah Johnson', expertise: 'AI/ML, Computer Vision', availability: 'Full-time', assigned: '5/8' },
    { name: 'Prof. Michael Chen', expertise: 'Blockchain, Smart Contracts', availability: 'Part-time', assigned: '3/5' },
    { name: 'Alex Rodriguez', expertise: 'Full Stack, DevOps', availability: 'Full-time', assigned: '7/10' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="mb-8">
        <h2 
          className="text-4xl font-bold mb-2"
          style={{
            background: 'linear-gradient(135deg, var(--primary), var(--accent))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          Organizer Control Center
        </h2>
        <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
          Manage events, track analytics, and engage participants
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="stats-card p-6 text-center">
          <div className="text-3xl font-bold mb-2">{events.length}</div>
          <div className="text-sm opacity-90">Total Events</div>
        </div>
        <div className="stats-card p-6 text-center">
          <div className="text-3xl font-bold mb-2">1,247</div>
          <div className="text-sm opacity-90">Participants</div>
        </div>
        <div className="stats-card p-6 text-center">
          <div className="text-3xl font-bold mb-2">89%</div>
          <div className="text-sm opacity-90">Satisfaction Rate</div>
        </div>
        <div className="stats-card p-6 text-center">
          <div className="text-3xl font-bold mb-2">$150k</div>
          <div className="text-sm opacity-90">Total Prizes</div>
        </div>
      </div>

      {/* Create Event Form */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-3" style={{ color: 'var(--primary)' }}>
          <PlusCircle className="w-5 h-5" />
          Create New Event
        </h3>
        <form onSubmit={handleEventSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="event-title" className="text-sm font-medium">Event Name</Label>
              <Input
                id="event-title"
                value={eventForm.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="Enter event name"
                required
                className="mt-2"
                data-testid="input-event-title"
              />
            </div>
            <div>
              <Label htmlFor="event-date" className="text-sm font-medium">Event Date</Label>
              <Input
                id="event-date"
                type="date"
                value={eventForm.date}
                onChange={(e) => handleInputChange('date', e.target.value)}
                required
                className="mt-2"
                data-testid="input-event-date"
              />
            </div>
            <div>
              <Label htmlFor="event-category" className="text-sm font-medium">Category</Label>
              <Select value={eventForm.category} onValueChange={(value) => handleInputChange('category', value)}>
                <SelectTrigger className="mt-2" data-testid="select-event-category">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ai">AI/ML</SelectItem>
                  <SelectItem value="web3">Web3</SelectItem>
                  <SelectItem value="sustainability">Sustainability</SelectItem>
                  <SelectItem value="fintech">FinTech</SelectItem>
                  <SelectItem value="health">HealthTech</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="event-prize" className="text-sm font-medium">Prize Pool</Label>
              <Input
                id="event-prize"
                value={eventForm.prize}
                onChange={(e) => handleInputChange('prize', e.target.value)}
                placeholder="e.g., $10,000"
                required
                className="mt-2"
                data-testid="input-event-prize"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="event-location" className="text-sm font-medium">Location</Label>
            <Input
              id="event-location"
              value={eventForm.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
              placeholder="Enter event location"
              required
              className="mt-2"
              data-testid="input-event-location"
            />
          </div>
          <div>
            <Label htmlFor="event-description" className="text-sm font-medium">Description</Label>
            <Textarea
              id="event-description"
              value={eventForm.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Enter event description"
              required
              className="mt-2"
              data-testid="textarea-event-description"
            />
          </div>
          <Button 
            type="submit" 
            className="btn-primary"
            disabled={createEventMutation.isPending}
            data-testid="button-create-event"
          >
            {createEventMutation.isPending ? 'Creating...' : 'Create Event'}
          </Button>
        </form>
      </GlassCard>

      {/* Real-time Analytics */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-3" style={{ color: 'var(--primary)' }}>
          <BarChart3 className="w-5 h-5" />
          Real-time Analytics
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-80">
            <h4 className="text-lg font-medium mb-4">Registration Trend</h4>
            <Line data={registrationData} options={chartOptions} />
          </div>
          <div className="h-80">
            <h4 className="text-lg font-medium mb-4">Category Distribution</h4>
            <Doughnut data={categoryData} options={doughnutOptions} />
          </div>
        </div>
      </GlassCard>

      {/* Event Status Tracker */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-3" style={{ color: 'var(--primary)' }}>
          <CheckSquare className="w-5 h-5" />
          Event Status Tracker
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border)' }}>
                <th className="text-left p-4 font-semibold">Event Name</th>
                <th className="text-left p-4 font-semibold">Date</th>
                <th className="text-left p-4 font-semibold">Participants</th>
                <th className="text-left p-4 font-semibold">Status</th>
                <th className="text-left p-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[...eventStatusData, ...events.slice(0, 3)].map((event, index) => {
                const displayName = 'title' in event ? event.title : event.name;
                const eventStatus = event.status ?? 'pending';
                return (
                  <tr key={index} className="border-b hover:bg-opacity-5 hover:bg-white transition-colors">
                    <td className="p-4">{displayName}</td>
                    <td className="p-4" style={{ color: 'var(--text-secondary)' }}>
                      {event.date}
                    </td>
                    <td className="p-4" style={{ color: 'var(--text-secondary)' }}>
                      {event.participants ?? 0}
                    </td>
                    <td className="p-4">
                      <span className={`status-badge status-${eventStatus}`}>
                        {eventStatus.charAt(0).toUpperCase() + eventStatus.slice(1)}
                      </span>
                    </td>
                    <td className="p-4">
                      <Button
                        variant="secondary"
                        size="sm"
                        data-testid={`manage-event-${index}`}
                      >
                        {eventStatus === 'completed' ? 'View' : 'Manage'}
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Email Announcement */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-3" style={{ color: 'var(--primary)' }}>
          <Mail className="w-5 h-5" />
          Send Announcement
        </h3>
        <div className="space-y-4">
          <div>
            <Label htmlFor="recipient-group" className="text-sm font-medium">Recipient Group</Label>
            <Select>
              <SelectTrigger className="mt-2" data-testid="select-recipient-group">
                <SelectValue placeholder="Select recipient group" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Participants</SelectItem>
                <SelectItem value="registered">Registered Users</SelectItem>
                <SelectItem value="winners">Past Winners</SelectItem>
                <SelectItem value="mentors">Mentors</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="email-subject" className="text-sm font-medium">Subject</Label>
            <Input
              id="email-subject"
              placeholder="Enter email subject"
              className="mt-2"
              data-testid="input-email-subject"
            />
          </div>
          <div>
            <Label htmlFor="email-message" className="text-sm font-medium">Message</Label>
            <Textarea
              id="email-message"
              placeholder="Enter your message"
              rows={4}
              className="mt-2"
              data-testid="textarea-email-message"
            />
          </div>
          <Button className="btn-primary" data-testid="button-send-announcement">
            Send Announcement
          </Button>
        </div>
      </GlassCard>

      {/* Resource Allocator */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-3" style={{ color: 'var(--primary)' }}>
          <Network className="w-5 h-5" />
          Smart Resource Allocator
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <Label htmlFor="venue" className="text-sm font-medium">Venue Assignment</Label>
            <Select>
              <SelectTrigger className="mt-2" data-testid="select-venue">
                <SelectValue placeholder="Select venue" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hall-a">Hall A - Main Stage</SelectItem>
                <SelectItem value="hall-b">Hall B - Workshop Area</SelectItem>
                <SelectItem value="hall-c">Hall C - Networking Zone</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="mentor" className="text-sm font-medium">Mentor Allocation</Label>
            <Select>
              <SelectTrigger className="mt-2" data-testid="select-mentor">
                <SelectValue placeholder="Select mentor" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sarah">Dr. Sarah Johnson</SelectItem>
                <SelectItem value="michael">Prof. Michael Chen</SelectItem>
                <SelectItem value="alex">Alex Rodriguez</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="equipment" className="text-sm font-medium">Equipment</Label>
            <Select>
              <SelectTrigger className="mt-2" data-testid="select-equipment">
                <SelectValue placeholder="Select equipment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="projectors">Projectors (5 available)</SelectItem>
                <SelectItem value="microphones">Microphones (10 available)</SelectItem>
                <SelectItem value="laptops">Laptops (15 available)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <Button className="btn-primary" data-testid="button-allocate-resources">
          Allocate Resources
        </Button>
      </GlassCard>

      {/* AI Draft Assistant */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-3" style={{ color: 'var(--primary)' }}>
          <Bot className="w-5 h-5" />
          AI Draft Assistant
        </h3>
        <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
          Generate event descriptions and promotional content
        </p>
        <div className="space-y-4">
          <div>
            <Label htmlFor="ai-prompt" className="text-sm font-medium">Prompt</Label>
            <Textarea
              id="ai-prompt"
              defaultValue="Create an engaging announcement for our upcoming Web3 hackathon with $50k in prizes, featuring workshops on blockchain development and NFT creation."
              rows={3}
              className="mt-2"
              data-testid="textarea-ai-prompt"
            />
          </div>
          <Button className="btn-primary" data-testid="button-generate-content">
            Generate Content
          </Button>
          <div 
            className="p-4 rounded-lg border"
            style={{
              background: 'var(--background-secondary)',
              borderColor: 'var(--border)',
            }}
          >
            <div className="text-sm mb-2" style={{ color: 'var(--text-muted)' }}>
              AI-Generated Sample:
            </div>
            <div style={{ color: 'var(--text-secondary)' }}>
              Join us for an exciting Web3 Innovation Hackathon! Compete for $50,000 in prizes while learning cutting-edge blockchain technologies. Our expert-led workshops will cover smart contract development, DeFi protocols, and NFT marketplace creation.
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Mentor Matching */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-3" style={{ color: 'var(--primary)' }}>
          <Users className="w-5 h-5" />
          Mentor Matching Algorithm
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--border)' }}>
                <th className="text-left p-4 font-semibold">Mentor</th>
                <th className="text-left p-4 font-semibold">Expertise</th>
                <th className="text-left p-4 font-semibold">Availability</th>
                <th className="text-left p-4 font-semibold">Assigned Teams</th>
              </tr>
            </thead>
            <tbody>
              {mentors.map((mentor, index) => (
                <tr key={index} className="border-b hover:bg-opacity-5 hover:bg-white transition-colors">
                  <td className="p-4">{mentor.name}</td>
                  <td className="p-4" style={{ color: 'var(--text-secondary)' }}>
                    {mentor.expertise}
                  </td>
                  <td className="p-4" style={{ color: 'var(--text-secondary)' }}>
                    {mentor.availability}
                  </td>
                  <td className="p-4" style={{ color: 'var(--text-secondary)' }}>
                    {mentor.assigned}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Emergency Help Mode */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-3" style={{ color: 'var(--primary)' }}>
          <AlertTriangle className="w-5 h-5" />
          Emergency Help Mode
        </h3>
        <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>
          Activate emergency protocols and instant support
        </p>
        <Button
          className="btn-primary text-white"
          style={{
            background: 'linear-gradient(135deg, #ff4444, #cc0000)',
            animation: 'emergencyPulse 2s ease-in-out infinite',
          }}
          data-testid="button-emergency"
        >
          <AlertTriangle className="w-5 h-5 mr-2" />
          Activate Emergency Mode
        </Button>
      </GlassCard>

      {/* Organizer Badges */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-3" style={{ color: 'var(--primary)' }}>
          <Award className="w-5 h-5" />
          Gamified Organizer Badges
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: 'star', title: 'Event Master', desc: '10+ Events', color: 'gold' },
            { icon: 'users', title: 'Community Builder', desc: '500+ Participants', color: 'silver' },
            { icon: 'chart-line', title: 'Analytics Pro', desc: '90% Success Rate', color: 'bronze' },
            { icon: 'rocket', title: 'Innovation Leader', desc: 'Top Rated', color: 'gold' },
          ].map((badge, index) => (
            <div key={index} className="text-center">
              <div 
                className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-3 cursor-pointer transition-all duration-300 hover:scale-110 hover:rotate-12 badge-${badge.color}`}
              >
                <i className={`fas fa-${badge.icon} text-xl`} />
              </div>
              <div className="font-semibold mb-1">{badge.title}</div>
              <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
                {badge.desc}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
