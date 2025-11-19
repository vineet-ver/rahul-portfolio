import {
  type Project,
  type InsertProject,
  type ContactMessage,
  type InsertContactMessage,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Projects
  getAllProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  
  // Contact Messages
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  getAllContactMessages(): Promise<ContactMessage[]>;
}

export class MemStorage implements IStorage {
  private projects: Map<string, Project>;
  private contactMessages: Map<string, ContactMessage>;

  constructor() {
    this.projects = new Map();
    this.contactMessages = new Map();
    this.seedProjects();
  }

  private seedProjects() {
    const demoProjects: InsertProject[] = [
      {
        title: 'E-Commerce Platform',
        description: 'Modern shopping experience with real-time inventory',
        longDescription: 'A full-featured e-commerce platform built with React and Node.js, featuring real-time inventory management, secure payment processing with Stripe, advanced product filtering, and a beautiful responsive design. The platform includes an admin dashboard for managing products, orders, and customers.',
        category: 'app',
        image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop',
        techStack: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'Tailwind CSS'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com',
        featured: true,
      },
      {
        title: '3D Puzzle Adventure',
        description: 'Immersive puzzle game with stunning 3D graphics',
        longDescription: 'An engaging 3D puzzle adventure game built with Three.js and WebGL. Players navigate through beautifully crafted levels, solving intricate puzzles using physics-based mechanics. Features include procedurally generated levels, particle effects, and smooth animations.',
        category: 'game',
        image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop',
        techStack: ['Three.js', 'WebGL', 'TypeScript', 'Vite'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com',
        featured: true,
      },
      {
        title: 'Task Management Suite',
        description: 'Collaborative project management tool',
        longDescription: 'A comprehensive task management application designed for teams. Features include drag-and-drop kanban boards, real-time collaboration, time tracking, file attachments, and detailed analytics. Built with modern technologies for optimal performance.',
        category: 'app',
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
        techStack: ['React', 'Express', 'Socket.io', 'MongoDB'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com',
        featured: false,
      },
      {
        title: 'Space Shooter',
        description: 'Fast-paced arcade shooter with retro vibes',
        longDescription: 'A thrilling space shooter game combining retro aesthetics with modern gameplay mechanics. Features include power-ups, boss battles, leaderboards, and stunning particle effects. Built entirely in the browser using Canvas API and Web Audio.',
        category: 'game',
        image: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=800&h=600&fit=crop',
        techStack: ['JavaScript', 'Canvas API', 'Web Audio API'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com',
        featured: false,
      },
      {
        title: 'Social Media Analytics',
        description: 'Data visualization dashboard for social insights',
        longDescription: 'An advanced analytics platform for social media managers. Track engagement metrics, audience demographics, and content performance across multiple platforms. Features beautiful charts, real-time data updates, and exportable reports.',
        category: 'app',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
        techStack: ['React', 'D3.js', 'Node.js', 'Redis'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com',
        featured: false,
      },
      {
        title: 'Multiplayer Card Game',
        description: 'Real-time strategy card game',
        longDescription: 'A strategic multiplayer card game with beautiful animations and real-time gameplay. Players build decks, compete in matches, and climb the leaderboards. Features include matchmaking, chat, and tournament modes.',
        category: 'game',
        image: 'https://images.unsplash.com/photo-1511882150382-421056c89033?w=800&h=600&fit=crop',
        techStack: ['React', 'WebSocket', 'Framer Motion', 'Node.js'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com',
        featured: false,
      },
    ];

    demoProjects.forEach((project) => {
      const id = randomUUID();
      this.projects.set(id, { ...project, id });
    });
  }

  // Projects
  async getAllProjects(): Promise<Project[]> {
    return Array.from(this.projects.values());
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = randomUUID();
    const project: Project = { ...insertProject, id };
    this.projects.set(id, project);
    return project;
  }

  // Contact Messages
  async createContactMessage(
    insertMessage: InsertContactMessage
  ): Promise<ContactMessage> {
    const id = randomUUID();
    const message: ContactMessage = {
      ...insertMessage,
      id,
      timestamp: new Date(),
    };
    this.contactMessages.set(id, message);
    return message;
  }

  async getAllContactMessages(): Promise<ContactMessage[]> {
    return Array.from(this.contactMessages.values());
  }
}

export const storage = new MemStorage();
