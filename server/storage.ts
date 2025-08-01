import { type User, type InsertUser, type BucketListItem, type InsertBucketListItem } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Bucket list operations
  getAllBucketListItems(): Promise<BucketListItem[]>;
  getBucketListItem(id: string): Promise<BucketListItem | undefined>;
  createBucketListItem(item: InsertBucketListItem): Promise<BucketListItem>;
  updateBucketListItem(id: string, updates: Partial<BucketListItem>): Promise<BucketListItem | undefined>;
  deleteBucketListItem(id: string): Promise<boolean>;
  completeBucketListItem(id: string): Promise<BucketListItem | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private bucketListItems: Map<string, BucketListItem>;

  constructor() {
    this.users = new Map();
    this.bucketListItems = new Map();
    
    // Add some initial items
    this.seedBucketListItems();
  }

  private seedBucketListItems() {
    const items: BucketListItem[] = [
      {
        id: "1",
        title: "Visit Santorini, Greece",
        description: "Experience the stunning sunsets and white-washed buildings of this Greek island paradise.",
        category: "travel",
        completed: false,
        createdAt: new Date("2023-12-01"),
        completedAt: null,
      },
      {
        id: "2",
        title: "Rock Climbing in Yosemite",
        description: "Conquer the legendary granite walls of Yosemite National Park and push my climbing limits.",
        category: "sports",
        completed: false,
        createdAt: new Date("2023-11-15"),
        completedAt: null,
      },
      {
        id: "3",
        title: "See Northern Lights in Iceland",
        description: "Witness the magical Aurora Borealis dancing across the Icelandic night sky.",
        category: "adventure",
        completed: true,
        createdAt: new Date("2023-08-20"),
        completedAt: new Date("2023-10-15"),
      },
      {
        id: "4",
        title: "African Safari in Kenya",
        description: "Experience the Big Five and witness the Great Migration in the Maasai Mara.",
        category: "adventure",
        completed: false,
        createdAt: new Date("2024-01-10"),
        completedAt: null,
      },
      {
        id: "5",
        title: "Learn to Surf in Bali",
        description: "Master the art of surfing on the perfect waves of Indonesia's tropical paradise.",
        category: "sports",
        completed: false,
        createdAt: new Date("2023-09-05"),
        completedAt: null,
      },
      {
        id: "6",
        title: "Hike to Machu Picchu",
        description: "Trek the ancient Inca Trail and discover the lost city of the Incas in Peru.",
        category: "travel",
        completed: false,
        createdAt: new Date("2023-08-30"),
        completedAt: null,
      },
    ];

    items.forEach(item => this.bucketListItems.set(item.id, item));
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
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllBucketListItems(): Promise<BucketListItem[]> {
    return Array.from(this.bucketListItems.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getBucketListItem(id: string): Promise<BucketListItem | undefined> {
    return this.bucketListItems.get(id);
  }

  async createBucketListItem(insertItem: InsertBucketListItem): Promise<BucketListItem> {
    const id = randomUUID();
    const item: BucketListItem = {
      ...insertItem,
      id,
      description: insertItem.description || null,
      createdAt: new Date(),
      completedAt: null,
    };
    this.bucketListItems.set(id, item);
    return item;
  }

  async updateBucketListItem(id: string, updates: Partial<BucketListItem>): Promise<BucketListItem | undefined> {
    const existingItem = this.bucketListItems.get(id);
    if (!existingItem) return undefined;
    
    const updatedItem = { ...existingItem, ...updates };
    this.bucketListItems.set(id, updatedItem);
    return updatedItem;
  }

  async deleteBucketListItem(id: string): Promise<boolean> {
    return this.bucketListItems.delete(id);
  }

  async completeBucketListItem(id: string): Promise<BucketListItem | undefined> {
    const item = this.bucketListItems.get(id);
    if (!item) return undefined;
    
    const completedItem = {
      ...item,
      completed: true,
      completedAt: new Date(),
    };
    this.bucketListItems.set(id, completedItem);
    return completedItem;
  }
}

export const storage = new MemStorage();
