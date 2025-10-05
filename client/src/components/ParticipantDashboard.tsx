import { useState, useEffect } from 'react';
import { Search, Filter, Trophy, Calendar, MapPin, Users } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { GlassCard } from '@/components/ui/glass-card';
import { useQuery } from '@tanstack/react-query';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import type { Event } from '@shared/schema';

export default function ParticipantDashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [userXP, setUserXP] = useLocalStorage('userXP', 2450);

  const { data: events = [], isLoading } = useQuery<Event[]>({
    queryKey: ['/api/events'],
  });

  const filterButtons = [
    { id: 'all', label: 'All' },
    { id: 'ai', label: 'AI/ML' },
    { id: 'web3', label: 'Web3' },
    { id: 'sustainability', label: 'Sustainability' },
    { id: 'fintech', label: 'FinTech' },
    { id: 'health', label: 'HealthTech' },
  ];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === 'all' || event.category === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const announcements = [
    { icon: 'bullhorn', text: 'New AI Hackathon starts next week - Register now!' },
    { icon: 'trophy', text: 'Congratulations to Team CodeNinja for winning the Web3 Challenge!' },
    { icon: 'star', text: 'Earn double XP this weekend on all completed challenges' },
  ];

  const xpPercentage = (userXP / 5000) * 100;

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
          Smart Gateway
        </h2>
        <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
          Discover upcoming hackathons and track your progress
        </p>
      </div>

      {/* XP Tracker */}
      <GlassCard className="p-6">
        <div className="flex justify-between items-center mb-4">
          <span className="font-semibold text-lg">Experience Points</span>
          <span className="font-bold" style={{ color: 'var(--primary)' }}>
            {userXP} / 5000 XP
          </span>
        </div>
        <div className="xp-bar">
          <div 
            className="xp-fill" 
            style={{ width: `${xpPercentage}%` }}
          />
        </div>
      </GlassCard>

      {/* Announcements Ticker */}
      <GlassCard className="p-4 overflow-hidden">
        <div className="ticker-content">
          {[...announcements, ...announcements].map((announcement, index) => (
            <div key={index} className="flex items-center gap-3 text-sm">
              <i className={`fas fa-${announcement.icon}`} style={{ color: 'var(--primary)' }} />
              <span style={{ color: 'var(--text-secondary)' }}>{announcement.text}</span>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5" style={{ color: 'var(--text-muted)' }} />
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search hackathons by name, location, or prize..."
            className="pl-10"
            data-testid="search-hackathons"
          />
        </div>

        <div className="flex gap-3 flex-wrap">
          {filterButtons.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              data-testid={`filter-${filter.id}`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="stats-card p-6 text-center">
          <div className="text-3xl font-bold mb-2">{events.length}</div>
          <div className="text-sm opacity-90">Active Events</div>
        </div>
        <div className="stats-card p-6 text-center">
          <div className="text-3xl font-bold mb-2">8</div>
          <div className="text-sm opacity-90">Registered</div>
        </div>
        <div className="stats-card p-6 text-center">
          <div className="text-3xl font-bold mb-2">5</div>
          <div className="text-sm opacity-90">Won</div>
        </div>
        <div className="stats-card p-6 text-center">
          <div className="text-3xl font-bold mb-2">{userXP}</div>
          <div className="text-sm opacity-90">Total XP</div>
        </div>
      </div>

      {/* Global Network Section */}
      <GlassCard className="p-8 text-center">
        <h3 className="text-2xl font-semibold mb-6" style={{ color: 'var(--primary)' }}>
          Global Hackathon Network
        </h3>
        <div className="flex justify-center mb-6">
          <div className="globe" />
        </div>
        <p style={{ color: 'var(--text-secondary)' }}>
          Connect with 10,000+ innovators worldwide
        </p>
      </GlassCard>

      {/* AI Recommendations */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-3" style={{ color: 'var(--primary)' }}>
          <i className="fas fa-brain" />
          AI Recommendations
        </h3>
        <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
          Based on your skills and interests
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {['Smart City Challenge', 'Climate Tech Sprint', 'EdTech Innovation'].map((title, index) => (
            <div
              key={index}
              className="p-4 rounded-lg border"
              style={{
                background: 'var(--background-secondary)',
                borderColor: 'var(--border)',
              }}
            >
              <div className="font-semibold mb-2">{title}</div>
              <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
                {95 - index * 7}% Match
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Hackathon Cards */}
      <div>
        <h3 className="text-2xl font-semibold mb-6" style={{ color: 'var(--text-primary)' }}>
          Upcoming Hackathons
        </h3>
        
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="glass-card p-6 animate-pulse">
                <div className="h-48 bg-gray-300 rounded-lg mb-4" />
                <div className="h-4 bg-gray-300 rounded mb-2" />
                <div className="h-4 bg-gray-300 rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <div
                key={event.id}
                className="glass-card overflow-hidden cursor-pointer transition-all duration-300 hover:transform hover:-translate-y-2"
                data-testid={`hackathon-card-${event.id}`}
              >
                <img
                  src={event.imageUrl || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop"}
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h4 className="text-xl font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
                    {event.title}
                  </h4>
                  
                  <div className="flex items-center gap-4 mb-4 text-sm" style={{ color: 'var(--text-secondary)' }}>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <div className="flex gap-2 flex-wrap mb-4">
                    {event.tags?.map((tag, index) => (
                      <span key={index} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="text-xl font-bold" style={{ color: 'var(--primary)' }}>
                      {event.prize}
                    </div>
                    <Button 
                      className="btn-primary"
                      data-testid={`register-${event.id}`}
                    >
                      Register
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredEvents.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <div className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
              No hackathons found
            </div>
            <p style={{ color: 'var(--text-secondary)' }}>
              Try adjusting your search terms or filters
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
