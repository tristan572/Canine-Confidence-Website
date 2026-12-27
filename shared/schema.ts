import { pgTable, text, serial, integer, boolean, timestamp, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  duration: text("duration").notNull(),
  location: text("location").notNull(),
  price: text("price").notNull(),
  category: text("category").notNull(),
  imageUrl: text("image_url"),
  features: text("features").array(),
});

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  priceRange: text("price_range"),
  category: text("category").notNull(),
  imageUrl: text("image_url"),
  inStock: boolean("in_stock").default(true),
});

export const packages = pgTable("packages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: text("price").notNull(),
  originalPrice: text("original_price"),
  duration: text("duration").notNull(),
  sessions: integer("sessions").notNull(),
  category: text("category").notNull(),
  features: text("features").array(),
  isPopular: boolean("is_popular").default(false),
  imageUrl: text("image_url"),
});

export const blogPosts = pgTable("blog_posts", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  author: text("author"),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  imageUrl: text("image_url"),
  publishedAt: timestamp("published_at").defaultNow(),
  readTime: text("read_time").notNull(),
  slug: text("slug").notNull().default(""),
  tags: text("tags").array(),
  metaTitle: text("meta_title"),
});

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  clientName: text("client_name").notNull(),
  clientEmail: text("client_email").notNull(),
  clientPhone: text("client_phone"),
  serviceId: integer("service_id").notNull(),
  preferredDate: text("preferred_date"),
  preferredTime: text("preferred_time"),
  dogName: text("dog_name").notNull(),
  dogBreed: text("dog_breed"),
  dogAge: text("dog_age"),
  dogWeight: text("dog_weight"),
  behaviorConcerns: text("behavior_concerns"),
  previousTraining: text("previous_training"),
  veterinaryInfo: text("veterinary_info"),
  emergencyContact: text("emergency_contact"),
  agreeToTerms: boolean("agree_to_terms").notNull(),
  status: text("status").default("pending"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const consultations = pgTable("consultations", {
  id: serial("id").primaryKey(),
  clientName: text("client_name").notNull(),
  clientEmail: text("client_email").notNull(),
  clientPhone: text("client_phone").notNull(),
  preferredCallTime: text("preferred_call_time"),
  dogInfo: text("dog_info"),
  concerns: text("concerns"),
  status: text("status").default("pending"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const contactSubmissions = pgTable("contact_submissions", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  serviceArea: text("service_area"),
  service: text("service"),
  message: text("message"),
  agreeToTerms: boolean("agree_to_terms").notNull(),
  status: text("status").default("new"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const cartItems = pgTable("cart_items", {
  id: serial("id").primaryKey(),
  productId: integer("product_id").notNull(),
  quantity: integer("quantity").notNull().default(1),
  sessionId: text("session_id").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const testimonials = pgTable("testimonials", {
  id: serial("id").primaryKey(),
  clientName: text("client_name").notNull(),
  dogName: text("dog_name"),
  rating: integer("rating").notNull(),
  reviewText: text("review_text").notNull(),
  service: text("service"),
  location: text("location"),
  createdAt: timestamp("created_at").defaultNow(),
  isActive: boolean("is_active").default(true),
});

export const subscribers = pgTable("subscribers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  subscribedAt: timestamp("subscribed_at").defaultNow(),
  isActive: boolean("is_active").default(true),
});

// Insert schemas
export const insertServiceSchema = createInsertSchema(services).omit({
  id: true,
});

export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
});

export const insertPackageSchema = createInsertSchema(packages).omit({
  id: true,
});

export const insertBlogPostSchema = createInsertSchema(blogPosts).omit({
  id: true,
  publishedAt: true,
});

export const insertBookingSchema = createInsertSchema(bookings).omit({
  id: true,
  status: true,
  createdAt: true,
});

// Shared by the consultation pop-up (client) and POST /api/consultations (server),
// so blank or whitespace-only details are rejected in both places.
export const insertConsultationSchema = createInsertSchema(consultations).omit({
  id: true,
  status: true,
  createdAt: true,
}).extend({
  clientName: z.string().trim().min(1, "Please enter your name"),
  clientEmail: z
    .string()
    .trim()
    .min(1, "Please enter your email address")
    .email("Please enter a valid email address"),
  // Lenient on purpose: accepts local and international formats such as
  // "0409 521 358", "(07) 1234 5678" or "+61 409 521 358".
  clientPhone: z
    .string()
    .trim()
    .min(1, "Please enter your phone number")
    .regex(/^[+\d(][\d\s()+.-]*$/, "Please enter a valid phone number")
    .refine((value) => value.replace(/\D/g, "").length >= 6, "Please enter a valid phone number"),
});

export const SERVICE_AREA_QUESTION =
  "In-person sessions are within 15km of Boondall (a travel fee applies beyond 10km). If you're further out, you're welcome to meet me at a park or spot inside that area. Can you do a session there?";
export const SERVICE_AREA_OPTIONS = {
  home: "Yes, at my place",
  meet: "Yes, I'll meet you somewhere in the area",
  virtual: "No, I'd like to hear about virtual coaching",
} as const;

export const insertContactSubmissionSchema = createInsertSchema(contactSubmissions).omit({
  id: true,
  status: true,
  createdAt: true,
}).extend({
  // Shared by the /contact form (client) and POST /api/contact (server).
  name: z.string().trim().min(1, "Please enter your name"),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address")
    .email("Please enter a valid email address"),
  serviceArea: z.enum(["home", "meet", "virtual"], {
    errorMap: () => ({ message: "Please let me know if you can do a session in my area" }),
  }),
  agreeToTerms: z.literal(true, {
    errorMap: () => ({ message: "Please agree to the terms and conditions" }),
  }),
});

export const insertCartItemSchema = createInsertSchema(cartItems).omit({
  id: true,
  createdAt: true,
});

export const insertTestimonialSchema = createInsertSchema(testimonials).omit({
  id: true,
  createdAt: true,
});

export const insertSubscriberSchema = createInsertSchema(subscribers).omit({
  id: true,
  subscribedAt: true,
  isActive: true,
}).extend({
  email: z.string().trim().email(),
});

// Types
export type Service = typeof services.$inferSelect;
export type InsertService = z.infer<typeof insertServiceSchema>;

export type Product = typeof products.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;

export type Package = typeof packages.$inferSelect;
export type InsertPackage = z.infer<typeof insertPackageSchema>;

export type BlogPost = typeof blogPosts.$inferSelect;
export type InsertBlogPost = z.infer<typeof insertBlogPostSchema>;

export type Booking = typeof bookings.$inferSelect;
export type InsertBooking = z.infer<typeof insertBookingSchema>;

export type Consultation = typeof consultations.$inferSelect;
export type InsertConsultation = z.infer<typeof insertConsultationSchema>;

export type ContactSubmission = typeof contactSubmissions.$inferSelect;
export type InsertContactSubmission = z.infer<typeof insertContactSubmissionSchema>;

export type CartItem = typeof cartItems.$inferSelect;
export type InsertCartItem = z.infer<typeof insertCartItemSchema>;

export type Testimonial = typeof testimonials.$inferSelect;
export type InsertTestimonial = z.infer<typeof insertTestimonialSchema>;

export type Subscriber = typeof subscribers.$inferSelect;
export type InsertSubscriber = z.infer<typeof insertSubscriberSchema>;
