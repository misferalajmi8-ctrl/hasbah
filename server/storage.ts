import { type Product, type InsertProduct, type Newsletter, type InsertNewsletter, type User, type InsertUser } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  getFeaturedProducts(): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  createNewsletterSubscription(subscription: InsertNewsletter): Promise<Newsletter>;
  getNewsletterByEmail(email: string): Promise<Newsletter | undefined>;
  
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private newsletters: Map<string, Newsletter>;
  private users: Map<string, User>;

  constructor() {
    this.products = new Map();
    this.newsletters = new Map();
    this.users = new Map();
    this.seedProducts();
  }

  private seedProducts() {
    const products: InsertProduct[] = [
      {
        name: "The Classic Fedora",
        price: 285,
        category: "Fedora",
        description: "Timeless elegance meets modern sophistication in our signature fedora, handcrafted from premium beaver felt.",
        materials: "100% Beaver Felt, Leather Sweatband, Grosgrain Ribbon",
        sizes: ["S", "M", "L", "XL"],
        imageUrl: "hat1",
        isFeatured: true,
      },
      {
        name: "Midnight Bowler",
        price: 320,
        category: "Bowler",
        description: "A refined interpretation of the classic bowler, perfect for the distinguished gentleman.",
        materials: "Fine Wool Felt, Satin Lining, Leather Trim",
        sizes: ["S", "M", "L", "XL"],
        imageUrl: "hat2",
        isFeatured: false,
      },
      {
        name: "Heritage Trilby",
        price: 245,
        category: "Trilby",
        description: "Sharp angles and a narrow brim define this modern classic, ideal for both casual and formal occasions.",
        materials: "Rabbit Felt, Silk Lining, Cotton Sweatband",
        sizes: ["S", "M", "L", "XL"],
        imageUrl: "hat3",
        isFeatured: false,
      },
      {
        name: "Artisan Panama",
        price: 395,
        category: "Panama",
        description: "Hand-woven in Ecuador using traditional techniques, this panama hat is the epitome of summer sophistication.",
        materials: "Toquilla Straw, Leather Sweatband, Grosgrain Band",
        sizes: ["S", "M", "L", "XL"],
        imageUrl: "hat4",
        isFeatured: true,
      },
      {
        name: "Vintage Newsboy",
        price: 195,
        category: "Newsboy",
        description: "A nostalgic nod to the early 20th century, this eight-panel cap combines heritage with contemporary style.",
        materials: "Wool Tweed, Cotton Lining, Snap Brim",
        sizes: ["S", "M", "L", "XL"],
        imageUrl: "hat5",
        isFeatured: false,
      },
      {
        name: "Executive Homburg",
        price: 450,
        category: "Homburg",
        description: "The hat of statesmen and diplomats, our Homburg exudes authority and refined taste.",
        materials: "Premium Beaver Felt, Silk Lining, Leather Trim",
        sizes: ["S", "M", "L", "XL"],
        imageUrl: "hat6",
        isFeatured: true,
      },
      {
        name: "Dapper Derby",
        price: 275,
        category: "Derby",
        description: "A structured crown and curved brim make this derby a statement piece for the fashion-forward.",
        materials: "Wool Felt, Satin Lining, Grosgrain Band",
        sizes: ["S", "M", "L", "XL"],
        imageUrl: "hat7",
        isFeatured: false,
      },
      {
        name: "Country Flat Cap",
        price: 165,
        category: "Flat Cap",
        description: "Perfect for countryside excursions or city strolls, this flat cap offers understated elegance.",
        materials: "Harris Tweed, Silk Lining, Leather Trim",
        sizes: ["S", "M", "L", "XL"],
        imageUrl: "hat8",
        isFeatured: false,
      },
    ];

    products.forEach((product) => {
      const id = randomUUID();
      this.products.set(id, { ...product, id });
    });
  }

  async getAllProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getFeaturedProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter((p) => p.isFeatured);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { ...insertProduct, id };
    this.products.set(id, product);
    return product;
  }

  async createNewsletterSubscription(insertSubscription: InsertNewsletter): Promise<Newsletter> {
    const id = randomUUID();
    const subscription: Newsletter = { ...insertSubscription, id };
    this.newsletters.set(id, subscription);
    return subscription;
  }

  async getNewsletterByEmail(email: string): Promise<Newsletter | undefined> {
    return Array.from(this.newsletters.values()).find(
      (sub) => sub.email.toLowerCase() === email.toLowerCase()
    );
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
}

export const storage = new MemStorage();
