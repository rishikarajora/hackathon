import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Filter, Users, Trophy, QrCode, MessageCircle, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { GlassCard } from '@/components/ui/glass-card';
import { useQuery } from '@tanstack/react-query';
import type { Event } from '@shared/schema';

export default function EventsDashboard() {
  const [domainFilter, setDomainFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [prizeFilter, setPrizeFilter] = useState('all');
  const [qrEventName, setQrEventName] = useState('');
  const [qrParticipantId, setQrParticipantId] = useState('');
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [currentCarouselSlide, setCurrentCarouselSlide] = useState(0);

  const { data: events = [] } = useQuery<Event[]>({
    queryKey: ['/api/events'],
  });

  const skills = [
    { id: 'react', label: 'React.js' },
    { id: 'python', label: 'Python' },
    { id: 'blockchain', label: 'Blockchain' },
    { id: 'ml', label: 'Machine Learning' },
    { id: 'design', label: 'UI/UX Design' },
    { id: 'node', label: 'Node.js' },
    { id: 'cloud', label: 'Cloud Computing' },
    { id: 'mobile', label: 'Mobile Dev' },
  ];

  const winners = [
    {
      title: 'AI Healthcare Challenge 2023',
      team: 'Team MediAI',
      description: 'Developed an AI-powered diagnostic tool that achieved 94% accuracy in early cancer detection.',
      prize: '$50,000',
      badge: 'gold'
    },
    {
      title: 'Climate Tech Summit 2023',
      team: 'Team EcoChain',
      description: 'Created a blockchain-based carbon credit marketplace connecting businesses with verified offset programs.',
      prize: '$30,000',
      badge: 'silver'
    },
    {
      title: 'FinTech Innovation 2023',
      team: 'Team PaySecure',
      description: 'Built a decentralized payment gateway with advanced fraud detection using ML algorithms.',
      prize: '$40,000',
      badge: 'bronze'
    }
  ];

  const teammates = [
    { name: 'Alex Chen', role: 'Full Stack Dev', skills: ['React', 'Node.js', 'AWS'], avatar: 'AC' },
    { name: 'Sarah Johnson', role: 'UX Designer', skills: ['Figma', 'Research', 'Prototyping'], avatar: 'SJ' },
    { name: 'Michael Park', role: 'ML Engineer', skills: ['Python', 'TensorFlow', 'NLP'], avatar: 'MP' },
  ];

  const chatMessages = [
    { user: 'John Doe', message: 'Anyone interested in forming a team for the AI Challenge?' },
    { user: 'Emma Smith', message: 'I\'m interested! I have experience with PyTorch and computer vision.' },
    { user: 'David Lee', message: 'Count me in! I can handle the backend infrastructure.' },
  ];

  const toggleSkill = (skillId: string) => {
    setSelectedSkills(prev => 
      prev.includes(skillId) 
        ? prev.filter(id => id !== skillId)
        : [...prev, skillId]
    );
  };

  const generateQRCode = () => {
    if (!qrEventName || !qrParticipantId) {
      alert('Please fill in both fields');
      return;
    }
  };

  const qrData = qrEventName && qrParticipantId 
    ? `Event: ${qrEventName}\nParticipant ID: ${qrParticipantId}\nDate: ${new Date().toLocaleDateString()}`
    : '';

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
          Smart Discovery Center
        </h2>
        <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
          Explore events, find teams, and track your journey
        </p>
      </div>

      {/* Advanced Filters */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-3" style={{ color: 'var(--primary)' }}>
          <Filter className="w-5 h-5" />
          Advanced Filters
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="domain" className="text-sm font-medium">Domain</Label>
            <Select value={domainFilter} onValueChange={setDomainFilter}>
              <SelectTrigger className="mt-2" data-testid="filter-domain">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Domains</SelectItem>
                <SelectItem value="ai">AI/ML</SelectItem>
                <SelectItem value="web3">Web3/Blockchain</SelectItem>
                <SelectItem value="iot">IoT</SelectItem>
                <SelectItem value="fintech">FinTech</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="location" className="text-sm font-medium">Location</Label>
            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger className="mt-2" data-testid="filter-location">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="online">Online</SelectItem>
                <SelectItem value="hybrid">Hybrid</SelectItem>
                <SelectItem value="onsite">On-site</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="prize" className="text-sm font-medium">Prize Range</Label>
            <Select value={prizeFilter} onValueChange={setPrizeFilter}>
              <SelectTrigger className="mt-2" data-testid="filter-prize">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Prizes</SelectItem>
                <SelectItem value="high">$10k+</SelectItem>
                <SelectItem value="medium">$5k - $10k</SelectItem>
                <SelectItem value="low">Under $5k</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </GlassCard>

      {/* Skill Tracker */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-3" style={{ color: 'var(--primary)' }}>
          <i className="fas fa-code" />
          Skill Tracker
        </h3>
        <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
          Select your skills to find matching events
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {skills.map((skill) => (
            <button
              key={skill.id}
              onClick={() => toggleSkill(skill.id)}
              className={`p-3 rounded-lg border transition-all duration-300 flex items-center justify-between ${
                selectedSkills.includes(skill.id) ? 'border-primary' : ''
              }`}
              style={{
                background: selectedSkills.includes(skill.id) 
                  ? 'rgba(15, 255, 193, 0.1)' 
                  : 'var(--background-secondary)',
                borderColor: selectedSkills.includes(skill.id) 
                  ? 'var(--primary)' 
                  : 'var(--border)',
              }}
              data-testid={`skill-${skill.id}`}
            >
              <span>{skill.label}</span>
              <div 
                className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-300 ${
                  selectedSkills.includes(skill.id) ? 'border-primary bg-primary' : 'border-gray-400'
                }`}
              >
                {selectedSkills.includes(skill.id) && (
                  <i className="fas fa-check text-xs" style={{ color: 'var(--background)' }} />
                )}
              </div>
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Past Winners Carousel */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-3" style={{ color: 'var(--primary)' }}>
          <Trophy className="w-5 h-5" />
          Past Winners
        </h3>
        <div className="relative overflow-hidden rounded-lg">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentCarouselSlide * 100}%)` }}
          >
            {winners.map((winner, index) => (
              <div key={index} className="min-w-full p-6">
                <h4 className="text-lg font-semibold mb-3" style={{ color: 'var(--primary)' }}>
                  {winner.title}
                </h4>
                <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
                  {winner.description}
                </p>
                <div className="flex items-center gap-4">
                  <div 
                    className={`w-12 h-12 rounded-full flex items-center justify-center badge-${winner.badge}`}
                  >
                    <Trophy className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-semibold">{winner.team}</div>
                    <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
                      Prize: {winner.prize}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-2 mt-4">
            {winners.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentCarouselSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentCarouselSlide === index ? 'bg-primary shadow-glow' : 'bg-gray-400'
                }`}
                data-testid={`carousel-dot-${index}`}
              />
            ))}
          </div>
        </div>
      </GlassCard>

      {/* QR Code Generator */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-3" style={{ color: 'var(--primary)' }}>
          <QrCode className="w-5 h-5" />
          Event Pass Generator
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="qr-event" className="text-sm font-medium">Event Name</Label>
              <Input
                id="qr-event"
                value={qrEventName}
                onChange={(e) => setQrEventName(e.target.value)}
                placeholder="Enter event name"
                className="mt-2"
                data-testid="input-qr-event"
              />
            </div>
            <div>
              <Label htmlFor="qr-participant" className="text-sm font-medium">Participant ID</Label>
              <Input
                id="qr-participant"
                value={qrParticipantId}
                onChange={(e) => setQrParticipantId(e.target.value)}
                placeholder="Enter your ID"
                className="mt-2"
                data-testid="input-qr-participant"
              />
            </div>
            <Button 
              onClick={generateQRCode} 
              className="btn-primary w-full"
              data-testid="button-generate-qr"
            >
              Generate Pass
            </Button>
          </div>
          <div 
            className="text-center p-8 rounded-xl"
            style={{ 
              background: 'var(--background-secondary)',
              border: '1px solid var(--border)' 
            }}
          >
            {qrData ? (
              <div>
                <div className="inline-block p-4 bg-white rounded-xl mb-4">
                  <QRCodeSVG
                    value={qrData}
                    size={200}
                    fgColor="#011627"
                    bgColor="#ffffff"
                  />
                </div>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  Scan this at the event entrance
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-60">
                <QrCode className="w-16 h-16 mb-4" style={{ color: 'var(--text-muted)' }} />
                <p style={{ color: 'var(--text-muted)' }}>
                  Enter event details to generate QR code
                </p>
              </div>
            )}
          </div>
        </div>
      </GlassCard>

      {/* Teammate Finder */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-3" style={{ color: 'var(--primary)' }}>
          <Users className="w-5 h-5" />
          Teammate Finder
        </h3>
        <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
          Connect with potential teammates
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {teammates.map((teammate, index) => (
            <div
              key={index}
              className="p-4 rounded-lg border"
              style={{
                background: 'var(--background-secondary)',
                borderColor: 'var(--border)',
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
                  style={{ 
                    background: 'linear-gradient(135deg, var(--primary), var(--accent))' 
                  }}
                >
                  {teammate.avatar}
                </div>
                <div>
                  <div className="font-semibold">{teammate.name}</div>
                  <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    {teammate.role}
                  </div>
                </div>
              </div>
              <div className="flex gap-1 flex-wrap">
                {teammate.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} className="tag text-xs">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Event Chat */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-3" style={{ color: 'var(--primary)' }}>
          <MessageCircle className="w-5 h-5" />
          Event Chat
        </h3>
        <div 
          className="h-64 overflow-y-auto p-4 rounded-lg mb-4 space-y-3"
          style={{ 
            background: 'var(--background-secondary)',
            border: '1px solid var(--border)' 
          }}
        >
          {chatMessages.map((msg, index) => (
            <div key={index}>
              <div className="font-medium text-sm mb-1">{msg.user}</div>
              <div 
                className="p-3 rounded-lg text-sm"
                style={{ 
                  background: 'var(--background-tertiary)',
                  color: 'var(--text-secondary)' 
                }}
              >
                {msg.message}
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-3">
          <Input
            placeholder="Type your message..."
            className="flex-1"
            data-testid="input-chat-message"
          />
          <Button className="btn-primary" data-testid="button-send-message">
            Send
          </Button>
        </div>
      </GlassCard>

      {/* AI Venue Recommender */}
      <GlassCard className="p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-3" style={{ color: 'var(--primary)' }}>
          <MapPin className="w-5 h-5" />
          AI Venue Recommender
        </h3>
        <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>
          Smart venue suggestions based on event requirements
        </p>
        <div 
          className="p-6 rounded-lg border"
          style={{
            background: 'var(--background-secondary)',
            borderColor: 'var(--border)',
          }}
        >
          <div className="flex items-center gap-4 mb-4">
            <i className="fas fa-building text-3xl" style={{ color: 'var(--primary)' }} />
            <div>
              <div className="font-semibold text-lg mb-1">Tech Innovation Hub</div>
              <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
                San Francisco, CA
              </div>
            </div>
          </div>
          <div className="mb-3" style={{ color: 'var(--text-secondary)' }}>
            Perfect for tech hackathons • Capacity: 500 • High-speed internet • 24/7 access
          </div>
          <div className="font-semibold" style={{ color: 'var(--primary)' }}>
            Recommendation Score: 95%
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
