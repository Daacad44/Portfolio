import { type User, type InsertUser, type Project, type InsertProject, type Contact, type InsertContact, type BlogPost, type InsertBlogPost, users, projects, contacts, blogPosts } from "@shared/schema";
import { randomUUID } from "crypto";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";
import bcrypt from "bcrypt";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  authenticateUser(username: string, password: string): Promise<User | null>;
  initializeAdminUser(): Promise<void>;
  
  getProjects(): Promise<Project[]>;
  getFeaturedProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, project: Partial<InsertProject>): Promise<Project | undefined>;
  deleteProject(id: string): Promise<boolean>;
  
  createContact(contact: InsertContact): Promise<Contact>;
  getContacts(): Promise<Contact[]>;
  
  getBlogPosts(): Promise<BlogPost[]>;
  getPublishedBlogPosts(): Promise<BlogPost[]>;
  getBlogPost(id: string): Promise<BlogPost | undefined>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private projects: Map<string, Project>;
  private contacts: Map<string, Contact>;
  private blogPosts: Map<string, BlogPost>;

  constructor() {
    this.users = new Map();
    this.projects = new Map();
    this.contacts = new Map();
    this.blogPosts = new Map();
    
    // Initialize with sample data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample projects
    const sampleProjects: Project[] = [
      {
        id: "1",
        title: "E-Commerce Platform",
        description: "Modern e-commerce solution with React, Node.js, and PostgreSQL featuring user authentication, payment integration, and admin dashboard.",
        image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
        technologies: ["React", "Node.js", "PostgreSQL", "Stripe", "Tailwind CSS"],
        liveUrl: "https://ecommerce-demo.example.com",
        githubUrl: "https://github.com/daacad/ecommerce-platform",
        category: "Web Development",
        featured: true,
        projectFiles: [],
        deploymentUrl: null,
        createdAt: new Date(),
      },
      {
        id: "2",
        title: "Fitness Mobile App",
        description: "Cross-platform fitness tracking app with social features, workout plans, and progress tracking.",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
        technologies: ["React Native", "Firebase", "Redux", "TypeScript"],
        liveUrl: "https://fitness-app-demo.example.com",
        githubUrl: "https://github.com/daacad/fitness-mobile-app",
        category: "Mobile Development",
        featured: true,
        projectFiles: [],
        deploymentUrl: null,
        createdAt: new Date(),
      },
      {
        id: "3",
        title: "Analytics Dashboard",
        description: "Real-time analytics dashboard with data visualization, reporting, and user management features.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
        technologies: ["Vue.js", "D3.js", "Python", "FastAPI", "PostgreSQL"],
        liveUrl: "https://analytics-dashboard-demo.example.com",
        githubUrl: "https://github.com/daacad/analytics-dashboard",
        category: "Web Development",
        featured: true,
        projectFiles: [],
        deploymentUrl: null,
        createdAt: new Date(),
      },
      {
        id: "4",
        title: "Task Management System",
        description: "Collaborative project management tool with team collaboration, file sharing, and real-time updates.",
        image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
        technologies: ["React", "TypeScript", "Node.js", "Socket.io", "MongoDB"],
        liveUrl: "https://taskflow-manager.example.com",
        githubUrl: "https://github.com/daacad/task-management-system",
        category: "Web Development",
        featured: true,
        projectFiles: [],
        deploymentUrl: null,
        createdAt: new Date(),
      },
      {
        id: "5",
        title: "Food Delivery App",
        description: "Modern food delivery mobile application with restaurant listings, order tracking, and payment integration.",
        image: "https://images.unsplash.com/photo-1526367790999-0150786686a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
        technologies: ["Flutter", "Dart", "Firebase", "Google Maps API", "Stripe"],
        liveUrl: "https://foodie-delivery.example.com",
        githubUrl: "https://github.com/daacad/food-delivery-app",
        category: "Mobile Development",
        featured: true,
        projectFiles: [],
        deploymentUrl: null,
        createdAt: new Date(),
      },
      {
        id: "6",
        title: "Portfolio Website Builder",
        description: "Drag-and-drop website builder for creatives and professionals with customizable templates and themes.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
        technologies: ["Next.js", "React", "Tailwind CSS", "Prisma", "Vercel"],
        liveUrl: "https://portfolio-builder.example.com",
        githubUrl: "https://github.com/daacad/portfolio-website-builder",
        category: "Web Development",
        featured: true,
        projectFiles: [],
        deploymentUrl: null,
        createdAt: new Date(),
      },
    ];

    sampleProjects.forEach(project => {
      this.projects.set(project.id, project);
    });

    // Sample blog posts
    const sampleBlogPosts: BlogPost[] = [
      {
        id: "1",
        title: "The Future of React: What's Coming in 2024",
        content: "Exploring the latest React features and how they're shaping the future of web development...",
        excerpt: "Exploring the latest React features and how they're shaping the future of web development...",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        category: "Development",
        published: true,
        createdAt: new Date("2024-01-15"),
      },
      {
        id: "2",
        title: "UX Design Principles That Actually Matter",
        content: "A deep dive into the fundamental UX principles that create meaningful user experiences...",
        excerpt: "A deep dive into the fundamental UX principles that create meaningful user experiences...",
        image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        category: "Design",
        published: true,
        createdAt: new Date("2024-01-10"),
      },
      {
        id: "3",
        title: "Building Cross-Platform Apps with React Native",
        content: "Best practices and tips for creating high-performance mobile applications...",
        excerpt: "Best practices and tips for creating high-performance mobile applications...",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
        category: "Mobile",
        published: true,
        createdAt: new Date("2024-01-05"),
      },
    ];

    sampleBlogPosts.forEach(post => {
      this.blogPosts.set(post.id, post);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const hashedPassword = await bcrypt.hash(insertUser.password, 10);
    const user: User = { ...insertUser, password: hashedPassword, id };
    this.users.set(id, user);
    return user;
  }

  async authenticateUser(username: string, password: string): Promise<User | null> {
    const user = await this.getUserByUsername(username);
    if (!user) return null;
    
    const isValid = await bcrypt.compare(password, user.password);
    return isValid ? user : null;
  }

  async initializeAdminUser(): Promise<void> {
    // MemStorage doesn't persist, so no admin initialization needed
  }

  async getProjects(): Promise<Project[]> {
    return Array.from(this.projects.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getFeaturedProjects(): Promise<Project[]> {
    return Array.from(this.projects.values())
      .filter(project => project.featured)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = randomUUID();
    const project: Project = {
      ...insertProject,
      id,
      liveUrl: insertProject.liveUrl || null,
      githubUrl: insertProject.githubUrl || null,
      deploymentUrl: insertProject.deploymentUrl || null,
      projectFiles: insertProject.projectFiles || [],
      featured: insertProject.featured ?? false,
      createdAt: new Date(),
    };
    this.projects.set(id, project);
    return project;
  }

  async updateProject(id: string, updateData: Partial<InsertProject>): Promise<Project | undefined> {
    const project = this.projects.get(id);
    if (!project) return undefined;
    
    const updatedProject = { ...project, ...updateData };
    this.projects.set(id, updatedProject);
    return updatedProject;
  }

  async deleteProject(id: string): Promise<boolean> {
    return this.projects.delete(id);
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = { 
      ...insertContact, 
      id, 
      createdAt: new Date() 
    };
    this.contacts.set(id, contact);
    return contact;
  }

  async getContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getPublishedBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values())
      .filter(post => post.published)
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async getBlogPost(id: string): Promise<BlogPost | undefined> {
    return this.blogPosts.get(id);
  }

  async createBlogPost(insertBlogPost: InsertBlogPost): Promise<BlogPost> {
    const id = randomUUID();
    const blogPost: BlogPost = { 
      ...insertBlogPost, 
      id, 
      published: insertBlogPost.published || false,
      createdAt: new Date() 
    };
    this.blogPosts.set(id, blogPost);
    return blogPost;
  }
}

// Database storage implementation
export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const hashedPassword = await bcrypt.hash(insertUser.password, 10);
    const [user] = await db
      .insert(users)
      .values({ ...insertUser, password: hashedPassword })
      .returning();
    return user;
  }

  async authenticateUser(username: string, password: string): Promise<User | null> {
    const user = await this.getUserByUsername(username);
    if (!user) return null;
    
    const isValid = await bcrypt.compare(password, user.password);
    return isValid ? user : null;
  }

  async initializeAdminUser(): Promise<void> {
    try {
      const existingAdmin = await this.getUserByUsername('admin');
      if (!existingAdmin) {
        await this.createUser({
          username: 'admin',
          password: 'admin123' // Change this password!
        });
        console.log('✅ Admin user created: username=admin, password=admin123');
        console.log('⚠️  Please change the admin password after first login!');
      }
    } catch (error) {
      console.error('Failed to initialize admin user:', error);
    }
  }

  async getProjects(): Promise<Project[]> {
    return await db.select().from(projects).orderBy(desc(projects.createdAt));
  }

  async getFeaturedProjects(): Promise<Project[]> {
    return await db.select()
      .from(projects)
      .where(eq(projects.featured, true))
      .orderBy(desc(projects.createdAt));
  }

  async getProject(id: string): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project || undefined;
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const [project] = await db
      .insert(projects)
      .values(insertProject)
      .returning();
    return project;
  }

  async updateProject(id: string, projectUpdate: Partial<InsertProject>): Promise<Project | undefined> {
    const [project] = await db
      .update(projects)
      .set(projectUpdate)
      .where(eq(projects.id, id))
      .returning();
    return project || undefined;
  }

  async deleteProject(id: string): Promise<boolean> {
    const result = await db.delete(projects).where(eq(projects.id, id));
    return (result?.rowCount ?? 0) > 0;
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const [contact] = await db
      .insert(contacts)
      .values(insertContact)
      .returning();
    return contact;
  }

  async getContacts(): Promise<Contact[]> {
    return await db.select().from(contacts).orderBy(desc(contacts.createdAt));
  }

  async getBlogPosts(): Promise<BlogPost[]> {
    return await db.select().from(blogPosts).orderBy(desc(blogPosts.createdAt));
  }

  async getPublishedBlogPosts(): Promise<BlogPost[]> {
    return await db.select()
      .from(blogPosts)
      .where(eq(blogPosts.published, true))
      .orderBy(desc(blogPosts.createdAt));
  }

  async getBlogPost(id: string): Promise<BlogPost | undefined> {
    const [post] = await db.select().from(blogPosts).where(eq(blogPosts.id, id));
    return post || undefined;
  }

  async createBlogPost(insertPost: InsertBlogPost): Promise<BlogPost> {
    const [post] = await db
      .insert(blogPosts)
      .values(insertPost)
      .returning();
    return post;
  }
}

// Use DatabaseStorage for production
export const storage = new DatabaseStorage();

// Initialize admin user on startup
storage.initializeAdminUser().catch(console.error);

// Keep MemStorage for fallback
export const memStorage = new MemStorage();
