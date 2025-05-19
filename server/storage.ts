import { 
  users, 
  contactMessages, 
  subscribers,
  volunteerShifts,
  resources,
  announcements,
  type User, 
  type InsertUser, 
  type ContactMessage, 
  type InsertContactMessage,
  type Subscriber,
  type InsertSubscriber,
  type VolunteerShift,
  type InsertVolunteerShift,
  type Resource,
  type InsertResource,
  type Announcement,
  type InsertAnnouncement
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  // User management
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: number, data: Partial<InsertUser>): Promise<User>;
  
  // Contact messages
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  
  // Email subscribers
  getSubscriberByEmail(email: string): Promise<Subscriber | undefined>;
  createSubscriber(subscriber: InsertSubscriber): Promise<Subscriber>;
  getAllSubscribers(): Promise<Subscriber[]>;
  
  // Volunteer portal
  getVolunteerShifts(userId: number): Promise<VolunteerShift[]>;
  createVolunteerShift(shift: InsertVolunteerShift): Promise<VolunteerShift>;
  updateVolunteerShift(id: number, data: Partial<InsertVolunteerShift>): Promise<VolunteerShift>;
  deleteVolunteerShift(id: number): Promise<boolean>;
  
  // Resources
  getResources(accessLevel?: string): Promise<Resource[]>;
  getResource(id: number): Promise<Resource | undefined>;
  createResource(resource: InsertResource): Promise<Resource>;
  updateResource(id: number, data: Partial<InsertResource>): Promise<Resource>;
  deleteResource(id: number): Promise<boolean>;
  
  // Announcements
  getAnnouncements(): Promise<Announcement[]>;
  getAnnouncement(id: number): Promise<Announcement | undefined>;
  createAnnouncement(announcement: InsertAnnouncement): Promise<Announcement>;
  updateAnnouncement(id: number, data: Partial<InsertAnnouncement>): Promise<Announcement>;
  deleteAnnouncement(id: number): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  // User Management
  async getUser(id: number): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }
  
  async updateUser(id: number, data: Partial<InsertUser>): Promise<User> {
    const result = await db.update(users)
      .set(data)
      .where(eq(users.id, id))
      .returning();
    return result[0];
  }

  // Contact Messages
  async createContactMessage(insertMessage: InsertContactMessage): Promise<ContactMessage> {
    const result = await db.insert(contactMessages).values(insertMessage).returning();
    return result[0];
  }
  
  // Email Subscribers
  async getSubscriberByEmail(email: string): Promise<Subscriber | undefined> {
    const result = await db.select().from(subscribers).where(eq(subscribers.email, email));
    return result[0];
  }

  async createSubscriber(insertSubscriber: InsertSubscriber): Promise<Subscriber> {
    const result = await db.insert(subscribers).values(insertSubscriber).returning();
    return result[0];
  }

  async getAllSubscribers(): Promise<Subscriber[]> {
    return db.select().from(subscribers).where(eq(subscribers.isActive, true));
  }
  
  // Volunteer Portal - Shifts
  async getVolunteerShifts(userId: number): Promise<VolunteerShift[]> {
    return await db.select()
      .from(volunteerShifts)
      .where(eq(volunteerShifts.userId, userId));
  }

  async createVolunteerShift(shift: InsertVolunteerShift): Promise<VolunteerShift> {
    const result = await db.insert(volunteerShifts)
      .values(shift)
      .returning();
    return result[0];
  }

  async updateVolunteerShift(id: number, data: Partial<InsertVolunteerShift>): Promise<VolunteerShift> {
    const result = await db.update(volunteerShifts)
      .set(data)
      .where(eq(volunteerShifts.id, id))
      .returning();
    return result[0];
  }

  async deleteVolunteerShift(id: number): Promise<boolean> {
    const result = await db.delete(volunteerShifts)
      .where(eq(volunteerShifts.id, id))
      .returning();
    return result.length > 0;
  }

  // Resources
  async getResources(accessLevel?: string): Promise<Resource[]> {
    if (accessLevel) {
      return await db.select()
        .from(resources)
        .where(eq(resources.accessLevel, accessLevel));
    }
    return await db.select().from(resources);
  }

  async getResource(id: number): Promise<Resource | undefined> {
    const result = await db.select()
      .from(resources)
      .where(eq(resources.id, id));
    return result[0];
  }

  async createResource(resource: InsertResource): Promise<Resource> {
    const result = await db.insert(resources)
      .values(resource)
      .returning();
    return result[0];
  }

  async updateResource(id: number, data: Partial<InsertResource>): Promise<Resource> {
    const result = await db.update(resources)
      .set(data)
      .where(eq(resources.id, id))
      .returning();
    return result[0];
  }

  async deleteResource(id: number): Promise<boolean> {
    const result = await db.delete(resources)
      .where(eq(resources.id, id))
      .returning();
    return result.length > 0;
  }

  // Announcements
  async getAnnouncements(): Promise<Announcement[]> {
    return await db.select().from(announcements);
  }

  async getAnnouncement(id: number): Promise<Announcement | undefined> {
    const result = await db.select()
      .from(announcements)
      .where(eq(announcements.id, id));
    return result[0];
  }

  async createAnnouncement(announcement: InsertAnnouncement): Promise<Announcement> {
    const result = await db.insert(announcements)
      .values(announcement)
      .returning();
    return result[0];
  }

  async updateAnnouncement(id: number, data: Partial<InsertAnnouncement>): Promise<Announcement> {
    const result = await db.update(announcements)
      .set(data)
      .where(eq(announcements.id, id))
      .returning();
    return result[0];
  }

  async deleteAnnouncement(id: number): Promise<boolean> {
    const result = await db.delete(announcements)
      .where(eq(announcements.id, id))
      .returning();
    return result.length > 0;
  }
}

export const storage = new DatabaseStorage();
