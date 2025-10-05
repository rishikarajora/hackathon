import { type User, type InsertUser, type Event, type InsertEvent, type Registration, type InsertRegistration } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  
  // Event operations
  getAllEvents(): Promise<Event[]>;
  getEvent(id: string): Promise<Event | undefined>;
  createEvent(event: InsertEvent): Promise<Event>;
  updateEvent(id: string, updates: Partial<Event>): Promise<Event | undefined>;
  deleteEvent(id: string): Promise<boolean>;
  
  // Registration operations
  createRegistration(registration: InsertRegistration): Promise<Registration>;
  getEventRegistrations(eventId: string): Promise<Registration[]>;
  getUserRegistrations(userId: string): Promise<Registration[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private events: Map<string, Event> = new Map();
  private registrations: Map<string, Registration> = new Map();

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // Initialize with sample events
    const sampleEvents: Event[] = [
      {
        id: "1",
        title: "AI Healthcare Innovation Challenge",
        description: "Develop AI solutions for healthcare challenges",
        date: "Dec 15-17, 2024",
        location: "San Francisco, CA",
        prize: "$50,000",
        category: "ai",
        tags: ["AI", "Healthcare", "Machine Learning"],
        participants: 245,
        status: "ongoing",
        imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop",
        createdAt: new Date(),
      },
      {
        id: "2",
        title: "Web3 DeFi Revolution",
        description: "Build the future of decentralized finance",
        date: "Dec 20-22, 2024",
        location: "Online",
        prize: "$30,000",
        category: "web3",
        tags: ["Blockchain", "DeFi", "Smart Contracts"],
        participants: 189,
        status: "pending",
        imageUrl: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=300&fit=crop",
        createdAt: new Date(),
      },
      {
        id: "3",
        title: "Climate Tech Solutions Summit",
        description: "Innovative solutions for climate change",
        date: "Jan 5-7, 2025",
        location: "Seattle, WA",
        prize: "$40,000",
        category: "sustainability",
        tags: ["Climate", "Sustainability", "IoT"],
        participants: 312,
        status: "pending",
        imageUrl: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=400&h=300&fit=crop",
        createdAt: new Date(),
      },
      {
        id: "4",
        title: "FinTech Payment Innovation",
        description: "Revolutionary payment solutions",
        date: "Jan 12-14, 2025",
        location: "New York, NY",
        prize: "$35,000",
        category: "fintech",
        tags: ["FinTech", "Payments", "Security"],
        participants: 156,
        status: "pending",
        imageUrl: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=400&h=300&fit=crop",
        createdAt: new Date(),
      },
      {
        id: "5",
        title: "EdTech Learning Platform Hackathon",
        description: "Transform education through technology",
        date: "Jan 18-20, 2025",
        location: "Boston, MA",
        prize: "$25,000",
        category: "ai",
        tags: ["EdTech", "AI", "Learning"],
        participants: 203,
        status: "pending",
        imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop",
        createdAt: new Date(),
      },
      {
        id: "6",
        title: "Smart City Infrastructure Challenge",
        description: "Building smarter, more sustainable cities",
        date: "Jan 25-27, 2025",
        location: "Austin, TX",
        prize: "$45,000",
        category: "sustainability",
        tags: ["Smart City", "IoT", "Sustainability"],
        participants: 278,
        status: "pending",
        imageUrl: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400&h=300&fit=crop",
        createdAt: new Date(),
      }
    ];

    sampleEvents.forEach(event => {
      this.events.set(event.id, event);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      xp: insertUser.xp ?? 2450,
      skills: (insertUser.skills ? [...insertUser.skills] : null) as string[] | null,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getAllEvents(): Promise<Event[]> {
    return Array.from(this.events.values());
  }

  async getEvent(id: string): Promise<Event | undefined> {
    return this.events.get(id);
  }

  async createEvent(insertEvent: InsertEvent): Promise<Event> {
    const id = randomUUID();
    const event: Event = {
      id,
      title: insertEvent.title,
      description: insertEvent.description ?? null,
      date: insertEvent.date,
      location: insertEvent.location,
      category: insertEvent.category,
      prize: insertEvent.prize,
      tags: (insertEvent.tags ? [...insertEvent.tags] : null) as string[] | null,
      participants: 0,
      status: insertEvent.status ?? null,
      imageUrl: insertEvent.imageUrl ?? null,
      createdAt: new Date(),
    };
    this.events.set(id, event);
    return event;
  }

  async updateEvent(id: string, updates: Partial<Event>): Promise<Event | undefined> {
    const event = this.events.get(id);
    if (!event) return undefined;
    
    const updatedEvent = { ...event, ...updates };
    this.events.set(id, updatedEvent);
    return updatedEvent;
  }

  async deleteEvent(id: string): Promise<boolean> {
    return this.events.delete(id);
  }

  async createRegistration(insertRegistration: InsertRegistration): Promise<Registration> {
    const id = randomUUID();
    const registration: Registration = {
      id,
      userId: insertRegistration.userId ?? null,
      eventId: insertRegistration.eventId ?? null,
      teamName: insertRegistration.teamName ?? null,
      skills: insertRegistration.skills ?? null,
      registeredAt: new Date(),
    };
    this.registrations.set(id, registration);
    return registration;
  }

  async getEventRegistrations(eventId: string): Promise<Registration[]> {
    return Array.from(this.registrations.values()).filter(reg => reg.eventId === eventId);
  }

  async getUserRegistrations(userId: string): Promise<Registration[]> {
    return Array.from(this.registrations.values()).filter(reg => reg.userId === userId);
  }
}

export const storage = new MemStorage();
