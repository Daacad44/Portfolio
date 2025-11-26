import type { Express } from "express";
import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs/promises";
import os from "os";
import { randomUUID } from "crypto";
import session from "express-session";
import connectPg from "connect-pg-simple";
import { storage } from "./storage";
import { insertProjectSchema, insertContactSchema } from "@shared/schema";
import { z } from "zod";
import { pool } from "./db";
import rateLimit from "express-rate-limit";
import { gmailService } from "./gmail";
import { put } from "@vercel/blob";

// Rate limiting for auth endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  message: { error: 'Too many login attempts, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});

// Rate limiting for contact form
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // limit each IP to 10 contact submissions per 15 minutes
  message: { error: 'Too many contact submissions, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});

// Anti-bot middleware for admin paths
function antiBot(req: any, res: any, next: any) {
  // Add no-index headers to prevent search engine crawling
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, nosnippet, noarchive');
  next();
}

// Session store
const pgStore = connectPg(session);
const sessionStore = new pgStore({
  pool: pool,
  createTableIfMissing: true,
  tableName: 'session'
});

// Authentication middleware
function requireAuth(req: any, res: any, next: any) {
  if (req.session?.user) {
    return next();
  }
  res.status(401).json({ error: 'Authentication required' });
}

// Login schema
const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required')
});

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

async function saveImageFile(file?: Express.Multer.File): Promise<string> {
  if (!file) {
    return "";
  }

  const token = process.env.BLOB_READ_WRITE_TOKEN;
  const safeName = file.originalname
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const uniqueName = `${Date.now()}-${safeName || randomUUID()}`;

  if (token) {
    const blob = await put(`portfolio/${uniqueName}`, file.buffer, {
      access: "public",
      contentType: file.mimetype,
      token,
    });
    return blob.url;
  }

  const uploadsDir = process.env.VERCEL
    ? path.join(os.tmpdir(), "uploads")
    : path.resolve(process.cwd(), "uploads");
  await fs.mkdir(uploadsDir, { recursive: true });
  const filePath = path.join(uploadsDir, uniqueName);
  await fs.writeFile(filePath, file.buffer);
  return `/uploads/${uniqueName}`;
}

export async function registerRoutes(app: Express): Promise<void> {
  // Enable trust proxy for accurate rate limiting behind reverse proxies
  app.set('trust proxy', 1);

  // Test Gmail connection on startup
  gmailService.testConnection().then(result => {
    if (result) {
      console.log('✓ Gmail service initialized successfully');
    } else {
      console.log('⚠ Gmail service connection failed - check credentials');
    }
  }).catch(err => {
    console.log('⚠ Gmail service startup test failed:', err.message);
  });

  // Session middleware
  app.use(session({
    store: sessionStore,
    secret: process.env.SESSION_SECRET || 'dev-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false, // Set to true in production with HTTPS
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    }
  }));

  // Authentication routes with rate limiting and anti-bot protection
  app.post("/api/auth/login", authLimiter, antiBot, async (req, res) => {
    try {
      const { username, password } = loginSchema.parse(req.body);
      const user = await storage.authenticateUser(username, password);
      
      if (!user) {
        return res.status(401).json({ error: 'Invalid username or password' });
      }
      
      (req.session as any).user = { id: user.id, username: user.username };
      res.json({ user: { id: user.id, username: user.username } });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: 'Invalid input', details: error.errors });
      }
      console.error('Login error:', error);
      res.status(500).json({ error: 'Login failed' });
    }
  });

  app.post("/api/auth/logout", antiBot, (req, res) => {
    req.session?.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: 'Logout failed' });
      }
      res.clearCookie('connect.sid');
      res.json({ message: 'Logged out successfully' });
    });
  });

  app.get("/api/auth/me", antiBot, (req, res) => {
    const user = (req.session as any)?.user;
    if (user) {
      res.json({ user });
    } else {
      res.status(401).json({ error: 'Not authenticated' });
    }
  });

  // Projects API
  app.get("/api/projects", async (req, res) => {
    try {
      const projects = await storage.getProjects();
      res.json(projects);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch projects" });
    }
  });

  app.get("/api/projects/featured", async (req, res) => {
    try {
      const projects = await storage.getFeaturedProjects();
      res.json(projects);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch featured projects" });
    }
  });

  app.get("/api/projects/:id", async (req, res) => {
    try {
      const project = await storage.getProject(req.params.id);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch project" });
    }
  });

  app.post("/api/projects", requireAuth, upload.single('image'), async (req, res) => {
    try {
      let image = req.body.image || "";
      if (req.file) {
        image = await saveImageFile(req.file);
      }

      const data = {
        ...req.body,
        technologies: req.body.technologies ? JSON.parse(req.body.technologies) : [],
        featured: req.body.featured === 'true',
        image,
      };

      const validatedData = insertProjectSchema.parse(data);
      const project = await storage.createProject(validatedData);
      res.status(201).json(project);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid project data", details: error.errors });
      }
      res.status(500).json({ error: "Failed to create project" });
    }
  });

  // Contact API
  app.post("/api/contact", contactLimiter, async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      
      // Store contact in database
      const contact = await storage.createContact(validatedData);
      
      // Send email notification via Gmail
      const emailData = {
        name: `${validatedData.firstName} ${validatedData.lastName}`,
        email: validatedData.email,
        subject: validatedData.subject,
        message: validatedData.message
      };
      
      const emailSent = await gmailService.sendContactEmail(emailData);
      
      if (emailSent) {
        res.status(201).json({ 
          message: "Message sent successfully and email notification delivered", 
          contact 
        });
      } else {
        res.status(201).json({ 
          message: "Message saved successfully but email notification failed", 
          contact 
        });
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Invalid contact data", details: error.errors });
      }
      console.error('Contact submission error:', error);
      res.status(500).json({ error: "Failed to send message" });
    }
  });

  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch contacts" });
    }
  });

  // Blog API
  app.get("/api/blog", async (req, res) => {
    try {
      const posts = await storage.getPublishedBlogPosts();
      res.json(posts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch blog posts" });
    }
  });

  app.get("/api/blog/:id", async (req, res) => {
    try {
      const post = await storage.getBlogPost(req.params.id);
      if (!post || !post.published) {
        return res.status(404).json({ error: "Blog post not found" });
      }
      res.json(post);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch blog post" });
    }
  });

  // Serve uploaded files
  app.use('/uploads', express.static('uploads'));

}
