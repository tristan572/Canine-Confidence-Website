import { 
  services, products, packages, blogPosts, bookings, consultations, contactSubmissions, cartItems, testimonials, subscribers,
  type Service, type InsertService,
  type Product, type InsertProduct,
  type Package, type InsertPackage,
  type BlogPost, type InsertBlogPost,
  type Booking, type InsertBooking,
  type Consultation, type InsertConsultation,
  type ContactSubmission, type InsertContactSubmission,
  type CartItem, type InsertCartItem,
  type Testimonial, type InsertTestimonial,
  type Subscriber, type InsertSubscriber
} from "@shared/schema";

export interface IStorage {
  // Services
  getServices(): Promise<Service[]>;
  getService(id: number): Promise<Service | undefined>;
  createService(service: InsertService): Promise<Service>;

  // Products
  getProducts(): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  getProductsByCategory(category: string): Promise<Product[]>;
  createProduct(product: InsertProduct): Promise<Product>;

  // Packages
  getPackages(): Promise<Package[]>;
  getPackage(id: number): Promise<Package | undefined>;
  getPackagesByCategory(category: string): Promise<Package[]>;
  createPackage(packageData: InsertPackage): Promise<Package>;

  // Blog Posts
  getBlogPosts(): Promise<BlogPost[]>;
  getBlogPost(id: number): Promise<BlogPost | undefined>;
  getBlogPostBySlug(slug: string): Promise<BlogPost | undefined>;
  createBlogPost(post: InsertBlogPost & { publishedAt?: Date }): Promise<BlogPost>;

  // Bookings
  getBookings(): Promise<Booking[]>;
  getBooking(id: number): Promise<Booking | undefined>;
  createBooking(booking: InsertBooking): Promise<Booking>;

  // Consultations
  getConsultations(): Promise<Consultation[]>;
  createConsultation(consultation: InsertConsultation): Promise<Consultation>;

  // Contact Submissions
  getContactSubmissions(): Promise<ContactSubmission[]>;
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;

  // Cart Items
  getCartItems(sessionId: string): Promise<CartItem[]>;
  addToCart(item: InsertCartItem): Promise<CartItem>;
  updateCartItem(id: number, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: number): Promise<boolean>;
  clearCart(sessionId: string): Promise<boolean>;

  // Testimonials
  getTestimonials(): Promise<Testimonial[]>;
  getTestimonial(id: number): Promise<Testimonial | undefined>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;

  // Subscribers
  getSubscribers(): Promise<Subscriber[]>;
  createSubscriber(subscriber: InsertSubscriber): Promise<Subscriber>;
}

export class MemStorage implements IStorage {
  private services: Map<number, Service>;
  private products: Map<number, Product>;
  private packages: Map<number, Package>;
  private blogPosts: Map<number, BlogPost>;
  private bookings: Map<number, Booking>;
  private consultations: Map<number, Consultation>;
  private contactSubmissions: Map<number, ContactSubmission>;
  private cartItems: Map<number, CartItem>;
  private testimonials: Map<number, Testimonial>;
  private subscribers: Map<number, Subscriber>;
  private currentServiceId: number;
  private currentProductId: number;
  private currentPackageId: number;
  private currentBlogPostId: number;
  private currentBookingId: number;
  private currentConsultationId: number;
  private currentContactSubmissionId: number;
  private currentCartItemId: number;
  private currentTestimonialId: number;
  private currentSubscriberId: number;

  constructor() {
    this.services = new Map();
    this.products = new Map();
    this.packages = new Map();
    this.blogPosts = new Map();
    this.bookings = new Map();
    this.consultations = new Map();
    this.contactSubmissions = new Map();
    this.cartItems = new Map();
    this.testimonials = new Map();
    this.subscribers = new Map();
    this.currentServiceId = 1;
    this.currentProductId = 1;
    this.currentPackageId = 1;
    this.currentBlogPostId = 1;
    this.currentBookingId = 1;
    this.currentConsultationId = 1;
    this.currentContactSubmissionId = 1;
    this.currentCartItemId = 1;
    this.currentTestimonialId = 1;
    this.currentSubscriberId = 1;

    this.seedData();
  }

  private seedData() {
    // Seed services
    const serviceData: InsertService[] = [
      {
        name: "Initial Canine Success Assessment",
        description: "**Stop Guessing, Start Training**\n\nFeeling confused about where to start? Have you tried standard training with limited success? This session is the crucial first step to creating positive change by diagnosing the root cause of your dog's behaviour rather than treating only the symptoms.\n\n**Perfect for:** All new clients, whether you're starting an obedience program, working through a specific challenge (like reactivity, digging, or anxiety), or looking to build a deeper bond with your dog.",
        duration: "60 minutes",
        location: "In-home assessment",
        price: "$120",
        category: "assessment",
        imageUrl: "/attached_assets/grey-staffy-portrait.webp",
        features: ["A full assessment of your dog's unique temperament, genetics, and needs", "An in-depth, personalised training roadmap outlining the clear steps needed to reach your goals", "Immediate clarity on communication and a few simple, actionable exercises you can start today", "A low-commitment entry to my training system, designed to save you time and money"]
      },

      {
        name: "One-on-One Private Coaching",
        description: "**Training Built Around You and Your Dog**\n\nThis is fully personalised dog training brought directly to you, held either in your home, where most problems happen, or at a public location relevant to your goals, such as a park for lead manners.\n\nI train your dog and coach you as the primary handler, giving you clear techniques you can keep using. You leave each session with practical skills, more confidence and a clearer relationship with your dog.",
        duration: "60 minutes",
        location: "In-home or suitable environment",
        price: "$120",
        category: "training",
        imageUrl: "/attached_assets/dog-giving-paw-to-owner.webp",
        features: ["Personalised in-home or public location training", "Learn effective training techniques", "Build strong relationship with your dog", "You become the primary trainer", "Cost-effective option", "Support every step of the way"]
      },
      {
        name: "In-home Day Train",
        description: "**Training Done For You**\n\nThis is my done-for-you service that delivers effective, focused training right to your doorstep. I take the stress and time commitment out of dog training by working with your dog one-on-one in the comfortable, familiar environment of your home. No need for you to be present!\n\nHave a skilled trainer focus on your specific goals, whether it's general obedience (manners, recall) or targeted behavioural needs (jumping, counter-surfing). Every session is tailored to your dog's unique personality using my fun, play-based approach.\n\nWith session-based pricing and flexible scheduling, this service is designed to fit your busy lifestyle, ensuring your dog quickly becomes a well-mannered, happy companion at home. For maximum and fastest results, I recommend booking multiple sessions per week.",
        duration: "30 minutes",
        location: "In-home training",
        price: "$60",
        category: "training",
        imageUrl: "/attached_assets/dog-playing-tug-on-deck.webp",
        features: ["Comfortable home environment", "General obedience or behavioural needs", "Tailored program for your dog", "Owners don't need to be home", "Flexible scheduling", "Session-based pricing", "Tools and treats included"]
      },
      {
        name: "Walk and Train",
        description: "**Building Confidence and Calm on Lead**\n\nIf your dog's walk is the most stressful part of your day, Walk and Train gives them focused one-on-one training around the places and distractions that make walking hard.\n\nI visit your home, then walk in your neighbourhood or drive to a nearby location. I reinforce the behaviours you choose while helping your dog move through the world more calmly.\n\nThis service carries established indoor skills into everyday walks and helps build more reliable responses outside the home. It is a useful follow-up to in-home training and private coaching.",
        duration: "40 minutes",
        location: "Home pickup and local area",
        price: "$60",
        category: "training",
        imageUrl: "/attached_assets/jack-russell-on-lead.webp",
        features: ["Home visit with walk from there or nearby location", "Reinforce behaviours of your choice", "Training at the parks and streets you walk", "Transition indoor training outdoors", "Reliable responses outside the home", "Tools and treats included"]
      },
      {
        name: "Adventure Walk and Training",
        description: "**A Fulfilling Outing**\n\nI'll pick up your dog and take them to a local forest, park or beach for an hour of adventure, exercise and skill work.\n\nYour dog gets time to run, sniff, play and explore safely while I practise useful skills such as recall, loose-lead foundations and impulse control around distractions. They return home exercised, mentally stimulated and content.",
        duration: "60 minutes", 
        location: "Local parks, forests, or beaches",
        price: "$80",
        category: "walking",
        imageUrl: "/attached_assets/terrier-running-with-ball-on-beach.webp",
        features: ["Collection from home", "Adventure locations", "Video updates", "Enrichment activities", "Fun and play", "Obedience Proofing", "Tools and treats included"]
      },
      {
        name: "Virtual Coaching and Support",
        description: "**Experienced Input, Wherever You Are**\n\nUse this private video call to fine-tune training details, bounce ideas around, review footage or build a practical training plan. It is available to anyone who wants experienced input without an in-person session.\n\nBring a specific problem, a list of questions or footage you want to unpack. We can work through what feels stuck and decide on useful next steps together.",
        duration: "60 minutes",
        location: "Video call (Zoom)",
        price: "$100",
        category: "consultation",
        imageUrl: "/attached_assets/owner-on-video-call.webp",
        features: ["A private one-hour video call from wherever you are", "Fine-tune training details or work through something that feels stuck", "Bounce ideas around and get a second perspective", "Build or refine a practical training plan"]
      }
    ];

    const serviceOverrides: Record<string, Partial<InsertService>> = {
      "Initial Canine Success Assessment": {
        price: "$120",
      },
      "One-on-One Private Coaching": {
        price: "$140",
      },
      "Virtual Coaching and Support": {
        price: "$120",
      },
      "In-home Day Train": {
        price: "$80",
      },
      "Walk and Train": {
        price: "$80",
        duration: "30 minutes",
      },
      "Adventure Walk and Training": {
        price: "$120",
      },
    };

    serviceData
      .filter((service) => service.name !== "In-home Day Train")
      .map((service) => ({ ...service, ...serviceOverrides[service.name] }))
      .forEach((service) => this.createService(service));

    // Seed products
    const productData: InsertProduct[] = [
      {
        name: "Long Lines",
        description: "Essential for recall training and giving your dog freedom while maintaining control. Perfect for building confidence in open spaces.",
        price: "45.00",
        priceRange: "$35 - $55",
        category: "equipment",
        imageUrl: "/attached_assets/red-setter-in-forest.webp",
        inStock: true
      },
      {
        name: "Standard Leash",
        description: "High-quality everyday leash designed for comfortable walks and basic training exercises. Durable and reliable for daily use.",
        price: "30.00",
        priceRange: "$25 - $35",
        category: "equipment",
        imageUrl: "/attached_assets/white-dog-looking-up.webp",
        inStock: true
      },
      {
        name: "Training Collars",
        description: "Comfortable, adjustable collars designed for training sessions. Safe and effective for teaching proper leash manners.",
        price: "40.00",
        priceRange: "$30 - $50",
        category: "equipment",
        imageUrl: "/attached_assets/white-dog-looking-up.webp",
        inStock: true
      },
      {
        name: "Training Balls",
        description: "Durable balls designed for fetch training and play-based learning. Great for building engagement and reward-based training.",
        price: "20.00",
        priceRange: "$15 - $25",
        category: "toys",
        imageUrl: "/attached_assets/white-dog-beside-bicycle-2.webp",
        inStock: true
      },
      {
        name: "Tug Toys",
        description: "Interactive tug toys perfect for building engagement and teaching impulse control through play. Essential for modern training methods.",
        price: "25.00",
        priceRange: "$20 - $35",
        category: "toys",
        imageUrl: "/attached_assets/white-dog-beside-bicycle.webp",
        inStock: true
      },
      {
        name: "Training Clickers",
        description: "Precise timing tools for mark-and-reward training. Help create clear communication between you and your dog.",
        price: "12.00",
        priceRange: "$8 - $15",
        category: "equipment",
        imageUrl: "https://images.unsplash.com/photo-1605568427561-40dd23c2acea?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        inStock: true
      },
      {
        name: "Enrichment Toys",
        description: "Mental stimulation toys that fulfill your dog's genetic needs. Perfect for keeping active minds engaged and satisfied.",
        price: "35.00",
        priceRange: "$25 - $45",
        category: "toys",
        imageUrl: "https://images.unsplash.com/photo-1605568427561-40dd23c2acea?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300",
        inStock: true
      }
    ];

    productData.forEach(product => this.createProduct(product));

    // Seed packages
    const packageData: InsertPackage[] = [
      {
        name: "The Confident Start Program",
        description: "An in-home early development program for puppies aged 8-20 weeks.\n\nTogether with you, I build confidence, connection and clear communication during your puppy's critical learning period. Get practical help with house training, barking, chewing your possessions and settling into life together.\n\n**Customised In-Home Coaching:** Sessions happen in your home and are shaped around your puppy, your household and your lifestyle.\n\n**Clear Foundations:** Build a shared language from day one so your puppy knows what you expect.\n\n**Play-Based Connection:** Learn how to use fulfilling play to build trust, cooperation and focus.\n\n**Essential Life Skills:** Work on social skills, house training and foundation manners, including recall and settling on place.",
        price: "$480",
        originalPrice: "$720",
        duration: "6 weeks",
        sessions: 6,
        category: "puppy",
        imageUrl: "/attached_assets/puppy-card-molly-800.webp",
        features: [
          "6 x Private, In-Home Expert Sessions (Save $240)",
          "Personalised House Training Guidance and Setup",
          "Socialisation and Desensitisation Guidance, With a Socialisation Checklist",
          "The 5 Foundational Manners: Sit, Stay, Come, Place, and Loose-Leash Walking Foundations",
          "BONUS: Comprehensive 50+ page Puppy Raising Guide (Included Free!)"
        ],
        isPopular: false
      },
      {
        name: "The Focused Progress Plan",
        description: "Achieve the reliable, lasting results you've been searching for.\n\nThis is your opportunity to unlock consistent progress and benefit from five personalised, one-on-one coaching sessions tailored to your unique goals—whether that's achieving perfect manners, tackling a specific behaviour, or deepening your bond.\n\n**Why Commit to the Focused Progress Plan?**\n\n**Dedicated, Personalised Coaching:** Receive five private sessions with ongoing feedback and support. This commitment ensures you move beyond troubleshooting into real proficiency and confidence for any issue you choose to focus on.\n\n**Built-in Momentum & Reliability:** This package is designed to harness the power of regular coaching, ensuring effective learning for both you and your dog. I build reliable skills that hold up in real-world distractions.\n\n**Clarity-First Philosophy:** I focus on giving your dog the clear communication they need and giving you an in-depth understanding of my methods, leading to consistent, stress-free improvement.\n\n**Exceptional Value:** This five-session commitment ensures effective, self-paced learning and provides exceptional value, saving you $50 compared to booking sessions individually.",
        price: "$550",
        originalPrice: "$600",
        duration: "5 sessions",
        sessions: 5,
        category: "behaviour,obedience",
        imageUrl: "/attached_assets/dog-jumping-at-sunset.webp",
        features: [
          "5 private coaching sessions that can be used for any behaviour or skill",
          "A practical approach built around your dog and the problem in front of us",
          "In-depth teaching of training methods that actually work for your dog",
          "Learn how clarity, connection and play fit into your dog's training",
          "Support from me between sessions",
          "Free guide: 'The Four Building Blocks of a Balanced Dog'"
        ],
        isPopular: true
      },
      {
        name: "From Chaos to Calm Program",
        description: "Stop the barking, lunging and anxiety. Start enjoying your life together.\n\nThis program is designed for dogs showing reactivity towards other dogs, people or environmental triggers. I address the root causes of the behaviour and give you practical ways to keep everyone safer while the training progresses.\n\n**Trainer Work and Owner Coaching:** Trainer-only sessions build the foundation, then coaching sessions help you carry those skills into daily life.\n\n**Addressing Root Causes:** I work on the anxiety, impulse control and emotional responses behind your dog's reactions, using counter-conditioning suited to their triggers.\n\n**Building Confidence and Trust:** Clear, consistent communication helps your dog feel safer and make calmer choices.\n\n**Focused Five-Week Program:** The program is delivered across five focused weeks, saving you $85 compared with single sessions.",
        price: "$990",
        originalPrice: "$1080",
        duration: "15 sessions",
        sessions: 15,
        category: "behaviour",
        imageUrl: "/attached_assets/rottweiler-lying-down-small.webp",
        features: [
          "Focused sessions aimed at steady behaviour change",
          "Clear communication that reduces confusion and helps your dog make better choices",
          "Practical handling for calmer walks and easier day-to-day situations",
          "Impulse-control and counter-conditioning work tailored to your dog's triggers",
          "I do the grunt work, then pass the critical information on to you so the results last",
          "Ongoing support, feedback and videos throughout the program",
          "Free guide: 'The Four Building Blocks of a Balanced Dog'"
        ],
        isPopular: true
      },
      // Hidden packages - pending implementation
      // {
      //   name: "Behaviour Transformation Package",
      //   description: "Comprehensive behaviour modification program for dogs with challenging behaviours. Via one-on-one coaching sessions I can address many problem behaviours including but not limited to anxiety, over-excitement, destructiveness, barking, lead pulling, defiance and more. This program is my flagship program. Turning dogs from 'behaving badly' to the perfect companion!",
      //   price: "$990",
      //   originalPrice: "$1150",
      //   duration: "8 weeks", 
      //   sessions: 8,
      //   category: "behaviour",
      //   imageUrl: "/attached_assets/image_1750048973571.webp",
      //   features: [
      //     "8 x 1-hour sessions",
      //     "Detailed behaviour assessment",
      //     "Customised training plan",
      //     "Management strategies",
      //     "Behavioural modification",
      //     "Ongoing support between sessions",
      //     "Follow-up check-ins and more"
      //   ],
      //   isPopular: true
      // },
      // {
      //   name: "Foundational Obedience Program",
      //   description: "Build your dogs foundational obedience skills to have a well mannered, balanced and fulfilled dog. Your bond with your dog will be the envy of your neighbourhood.",
      //   price: "$990",
      //   originalPrice: "$1150",
      //   duration: "8 weeks",
      //   sessions: 8,
      //   category: "obedience",
      //   imageUrl: "/attached_assets/image_1750049053389.webp",
      //   features: [
      //     "8 x private 1-hour sessions",
      //     "Training plan and homework guide",
      //     "Skills - sit, down, come, place, loose lead + more",
      //     "Play development",
      //     "Impulse control",
      //     "Confidence building + more"
      //   ],
      //   isPopular: false
      // },
      // {
      //   name: "Reactivity Rehabilitation Program",
      //   description: "Comprehensive program for dogs showing reactivity towards other dogs, people, or environmental triggers. This package combines trainer only sessions and owner coaching sessions for life long skill retention but also efficient and effective rehabilitation.",
      //   price: "$1100",
      //   originalPrice: "$1250",
      //   duration: "4 weeks",
      //   sessions: 12,
      //   category: "behaviour",
      //   imageUrl: "/attached_assets/rottweiler-lying-down-small.webp",
      //   features: [
      //     "Training plan and homework supplied",
      //     "Foundations and communication",
      //     "Management techniques",
      //     "Confidence building and genetic fulfilment",
      //     "Impulse control",
      //     "Counter-conditioning",
      //     "Safe socialisation strategies",
      //     "Lifetime support guarantee"
      //   ],
      //   isPopular: false
      // },
      {
        name: "The Connected Companion Walk",
        description: "Stop the struggle and start enjoying your walks.\n\nThis program works on pulling and resistance by building focus, connection and clear communication across a focused two-week block.\n\n**Four Trainer-Led Sessions:** I work directly with your dog to build better walking habits and improve how they feel about the collar and lead.\n\n**One Owner Coaching Session:** The final session shows you the lead handling and communication your dog already understands so the progress transfers to you.\n\n**Clear Communication:** Your dog learns what you want on a walk and how to make calmer choices beside you.\n\n**Important Note:** If your dog is barking and lunging at dogs or people, start with an assessment and I'll recommend the right program.",
        price: "$340",
        originalPrice: "$360",
        duration: "1 week",
        sessions: 5,
        category: "obedience",
        imageUrl: "/attached_assets/small-dog-on-lead-brick-path.webp",
        features: [
          "5 targeted sessions: 4 trainer-led walks and 1 coaching session with you",
          "Focus and obedience practised while your dog moves through everyday distractions",
          "Lead handling skills for the most persistent pullers",
          "A tailored plan to improve how your dog feels about the collar and lead",
          "Free guide: 'The Four Building Blocks of a Balanced Dog'"
        ],
        isPopular: false
      },

      {
        name: "The Foundation Program",
        description: "Focused training brought to your doorstep. Across four in-home Day Train sessions, I get to know your dog and work consistently on the priorities that matter most. The private coaching session then shows you how to carry those skills forward.\n\n**Flexible Focus:** Use the sessions for obedience, foundation skills, behaviour work or fulfilment.\n\n**Training Built Around Your Dog:** The work is shaped around your dog's personality, learning style and current needs.\n\n**Consistent Practice:** Repeated sessions help build clearer, more reliable habits.\n\n**Feedback and Coaching:** You receive video updates, practical feedback and a private coaching session with you.",
        price: "$280",
        originalPrice: "$300",
        duration: "5 sessions",
        sessions: 5,
        category: "obedience",
        imageUrl: "/attached_assets/french-bulldog-playing-with-toy.webp",
        features: [
          "4 private in-home Day Train sessions, followed by 1 private coaching session with you",
          "Use the sessions for obedience, foundation skills, behaviour work or fulfilment",
          "A training plan built around the problems you want to solve first",
          "Feedback and video updates so you can see what your dog is learning",
          "Free guide: 'The Four Building Blocks of a Balanced Dog'"
        ],
        isPopular: false
      },
      {
        name: "The Real World Reliability Package",
        description: "Move beyond the backyard and build more reliable skills on everyday walks. I collect your dog from home and use five sessions to practise obedience and loose-lead walking around traffic, people, sounds and other everyday distractions.\n\n**Skills for Everyday Walks:** Each session carries indoor skills into the places where you actually need them.\n\n**Confidence and Clarity:** Consistent practice helps your dog understand what is expected on lead.\n\n**Loose-Lead Practice:** I work directly on pulling, focus and manners while your dog is moving.\n\n**Home Pickup Included:** I come to you and return your dog after every session.",
        price: "$280",
        originalPrice: "$300",
        duration: "5 sessions",
        sessions: 5,
        category: "obedience",
        imageUrl: "/attached_assets/dog-sitting-at-owners-feet.webp",
        features: [
          "5 trainer-led 30-minute Walk and Train sessions",
          "Home pickup included",
          "Obedience and manners practised during everyday walks",
          "Dedicated loose-lead walking practice",
          "Skills built around traffic, people, dogs and other everyday distractions",
          "Free guide: 'The Four Building Blocks of a Balanced Dog'"
        ],
        isPopular: false
      },
      {
        name: "The Adventure Pack",
        description: "Five varied adventures give your dog exercise, exploration and repeated skill work around everyday distractions. I collect your dog from home and choose forests, beaches or parks that suit their needs and training goals.\n\n**Reliable Habits:** Repeated outings help your dog practise focus across different environments.\n\n**Skills Around Distractions:** I work on recall, loose-lead foundations and impulse control while life is happening around them.\n\n**Mental and Physical Fulfilment:** Your dog gets time to run, sniff, play and explore safely.\n\n**Video and Feedback:** You receive an update after every outing, including useful tips for you.",
        price: "$375",
        originalPrice: "$400",
        duration: "5 sessions",
        sessions: 5,
        category: "adventure",
        imageUrl: "/attached_assets/beagle-on-beach.webp",
        features: [
          "5 one-hour adventure outings with training built in",
          "Home pickup included",
          "Recall and impulse-control practice around distractions",
          "Safe exploration, play and fulfilment suited to your dog",
          "Video and feedback after every outing, with useful tips for you",
          "Free guide: 'The Four Building Blocks of a Balanced Dog'"
        ],
        isPopular: false
      }
    ];

    const currentPackageOverrides: Record<string, Partial<InsertPackage>> = {
      "The Confident Start Program": {
        price: "$660",
        originalPrice: undefined,
        duration: "Use within 3 months",
        features: [
          "6 Private In-Home Coaching Sessions for You, Your Family and Your Puppy",
          "Personalised House Training Guidance and Setup",
          "Socialisation and Desensitisation Guidance, With a Socialisation Checklist",
          "The 5 Foundational Manners: Sit, Stay, Come, Place and Loose-Lead Walking Foundations",
          "Toilet Training Tracker to Spot Your Puppy's Patterns",
          "Free Comprehensive 50+ Page Puppy Raising Guide",
        ],
      },
      "The Foundation Program": {
        price: "$430",
        originalPrice: "$460",
        duration: "1 week · use within 6 months",
        description: "Engagement, motivation and fulfilment, plus the start of clear communication. Across four trainer-led sessions at home or on walks, I get to know your dog and work consistently on the priorities that matter most. The coaching session then shows you how to carry those skills forward.\n\n**Flexible Focus:** Use the sessions for obedience, foundation skills, behaviour work or fulfilment.\n\n**Training Built Around Your Dog:** The work is shaped around your dog's personality, learning style and current needs.\n\n**Feedback and Coaching:** You receive video updates, practical feedback and a private coaching session with you.",
        features: [
          "4 trainer-led sessions (In-Home Day Train or Walk and Train), followed by 1 coaching session with you",
          "Use the sessions for obedience, foundation skills, behaviour work or fulfilment",
          "A training plan built around the problems you want to solve first",
          "Feedback and video updates so you can see what your dog is learning",
          "Free guide: 'The Four Building Blocks of a Balanced Dog'",
        ],
      },
      "The Connected Companion Walk": {
        name: "The Connected Companion",
        price: "$1,290",
        originalPrice: "$1,380",
        duration: "3 weeks · use within 6 months",
        sessions: 15,
        description: "A complete communication system and skills you can rely on in everyday life.\n\nOver three weeks I train your dog at home and out on walks, help with common behaviour problems and mild to moderate reactivity, and coach you each week so the skills transfer to you.\n\n**Four Trainer-Led Sessions a Week:** I do the hard part, so the skills are already in place before you take over.\n\n**One Coaching Session a Week:** I show you what to do, why it works and how to keep it going, with detailed written notes to follow.\n\n**Clear Communication:** Your dog learns what you want, when they've got it right and when they haven't.",
        features: [
          "15 sessions over three weeks: 4 trainer-led sessions and 1 coaching session each week",
          "A complete communication system your dog understands",
          "Reliable skills practised at home and around everyday distractions",
          "Help with common behaviour problems and mild to moderate reactivity",
          "Feedback and video updates throughout the program",
          "Free guide: 'The Four Building Blocks of a Balanced Dog'",
        ],
      },
      "From Chaos to Calm Program": {
        name: "The Balanced Canine",
        price: "$2,500",
        originalPrice: "$2,760",
        duration: "6 weeks · use within 6 months",
        sessions: 30,
        description: "For severe or long-standing reactivity, multiple triggers, anxiety and aggression.\n\nThis program works on what is driving the behaviour, with time to change how your dog feels as well as what they do, and practical ways to keep everyone safe while the training progresses.\n\n**Four Trainer-Led Sessions a Week:** I work directly with your dog on the anxiety, impulse control and emotional responses behind their reactions.\n\n**One Coaching Session a Week:** You learn the handling and communication your dog already understands, so the progress carries into daily life.\n\n**Six Focused Weeks:** 30 sessions give real behaviour change the time it needs.",
      },
      "The Focused Progress Plan": {
        price: "$650",
        originalPrice: "$700",
        duration: "Use within 6 months",
      },
      "The Real World Reliability Package": {
        price: "$375",
        originalPrice: "$400",
        duration: "Use within 6 months",
      },
      "The Adventure Pack": {
        price: "$570",
        originalPrice: "$600",
        duration: "Use within 6 months",
      },
    };

    const currentPackageNames = Object.keys(currentPackageOverrides);
    const currentPackageData: InsertPackage[] = packageData
      .filter((pkg) => currentPackageNames.includes(pkg.name))
      .map((pkg) => {
        const current = { ...pkg, ...currentPackageOverrides[pkg.name] };
        return current;
      });

    currentPackageData.forEach((pkg) => this.createPackage(pkg));

    // Seed blog posts - Four Building Blocks Articles
    const blogData: (InsertBlogPost & { publishedAt?: Date })[] = [
      {
        title: "Health: The Foundation of Everything",
        excerpt: "Before a dog can learn, behave, or thrive, they have to feel good in their body. This is the non-negotiable starting point.",
        content: `# Health: The Foundation of Everything

*Before a dog can learn, behave, or thrive, they have to feel good in their body. This is the non-negotiable starting point.*

A dog in pain, discomfort, or poor health can't focus, cooperate, or stay calm. Train over that and nothing holds.

Health comes first. Always.

## Nutrition that actually fuels them

Diet is the cornerstone. Dogs perform better when they're properly fed, same as us.

The best approach combines raw, air-dried, or freeze-dried food. Maximum nutrient density, minimal processing. Puppies especially need that quality for their growing brains and bodies.

High-quality kibble can fill in around that for cost and convenience. That's fine. But the goal stays the same: nutrient-dense, species-appropriate food.

Poor nutrition doesn't just affect coat or energy. It shows up as behavioural issues, hyperactivity, and serious illness years down the track. When dogs feel good from the inside, they're more cooperative and focused. That isn't a coincidence.

## Rest is non-negotiable

Most people drastically underestimate how much sleep dogs need.

Depending on age and breed, that's 12 to 20 hours a day. This isn't laziness. It's biology. Their nervous systems need that time to process information, recover from stimulation, and reset.

Overstimulated dogs don't get tired. They get hyperactive, mouthy, and harder to manage. A lot of what gets labelled "stubborn" or "disobedient" is actually a dog who hasn't had enough recovery.

Structured downtime matters. So does a calm space where the dog can switch off.

## Pain hides in plain sight

Pain is the most overlooked factor in training problems.

Dogs are stoic. They hide discomfort. Which means it's easy to miss the signs that something is wrong.

If your dog's behaviour changes suddenly, if they start resisting handling, if training that worked stops working, look at pain first.

The quiet signs:
- Reluctance to jump up or down
- Changes in posture
- Increased irritability
- Licking the same spot over and over
- Resistance to being touched in a particular area

Acute injuries and chronic issues both count. Arthritis. Gut problems. Structural stuff. A dog in pain can't give you their best effort, no matter how much they want to.

## The vet is part of the team

Regular check-ups aren't just for when things go wrong. They're how you maintain the foundation.

When your dog feels good physically, everything else becomes possible. They can focus, they can learn, they can regulate their emotions, and they can truly partner with you. Health isn't just the first step—it's the foundation that supports everything meaningful you'll build together.`,
        imageUrl: "/attached_assets/health-foundation.webp",
        readTime: "8 min read",
        publishedAt: new Date("2025-10-01"),
        tags: ["health", "foundation", "wellness", "four building blocks"],
        slug: "health-foundation-dog-training"
      },
      {
        title: "Lifestyle: Fulfilling Your Dog's Mind and Purpose",
        excerpt: "Once health is sorted, your dog needs a job. Without one, you'll get restlessness, anxiety, or behaviour that looks like disobedience but isn't.",
        content: `# Lifestyle: Fulfilling Your Dog's Mind and Purpose

*Once health is sorted, your dog needs a job. Without one, you'll get restlessness, anxiety, or behaviour that looks like disobedience but isn't.*

Once physical health is in check, your dog needs a healthy mind and purpose. Without it, dogs become restless, anxious, or hard to manage. Not because they're a problem. Because they're having a problem.

## Every dog has wiring underneath the breed

Every breed has natural drives, carefully built through generations of selective breeding. Those instincts don't disappear because your dog lives in a Brisbane suburb instead of a working farm.

The herding dog still wants to control movement. The retriever still craves carrying and delivering. The guardian still feels compelled to watch the territory.

Ignore that wiring and you're asking the dog to suppress something fundamental about who they are. That doesn't create a calm, obedient dog. It creates a frustrated one who'll find their own outlets, usually ones you don't appreciate.

## You don't need to give them the actual job

You don't need to give your Border Collie a flock or your Lab a hunting trip. You just need meaningful activities that satisfy the same drives in ways that work in modern life.

When dogs get appropriate outlets for their genetic needs, something shifts. They become more cooperative. More focused. More willing to work with you instead of against you.

Working breeds need challenges that engage both mind and body. High-energy dogs need structured outlets for their instincts. Even lower-drive dogs benefit from activities connected to their breeding purpose. Confidence and satisfaction in one area carries into every other.

## Freedom inside structure

Dogs need time to just be dogs. That means running, sniffing, chewing, exploring on their own terms.

But that freedom needs structure around it.

Sniff walks where the dog can move at their own pace and follow their nose. Off-lead time in safe areas where they can stretch out. Designated chewing stations so the appropriate items are obvious.

The key word is structured. Total suppression creates frustration. Total freedom creates chaos. Structured expression creates balance.

When dogs have appropriate outlets for natural behaviour, they're more willing to follow rules in other areas. The relationship runs on cooperation, not enforcement.

## Play with you is the strongest medicine

Play isn't entertainment. It's how dogs bond, learn, and regulate emotion.

The strongest play is interactive play between you and your dog. Not just dogs at the park. Not just toys on their own. Tug, chase, fetch, with you in the middle.

When you become your dog's main source of fun, you become the most relevant thing in their day. That relevance translates directly into better attention, better cooperation, better responses to direction. It's the foundation of the relationship.

## Scent work isn't just for hounds

Scenting is a biological need for all dogs. Their nose is their primary way of understanding the world.

This is why lifestyle and fulfillment must come before demanding obedience or trying to eliminate unwanted behaviors. Find what truly drives and motivates your individual dog, provide appropriate outlets for those drives, and you'll discover that everything else becomes significantly easier to achieve.`,
        imageUrl: "/attached_assets/lifestyle-fulfilling-dog-mind.webp",
        readTime: "10 min read",
        publishedAt: new Date("2025-10-08"),
        tags: ["lifestyle", "mental stimulation", "breed drives", "four building blocks"],
        slug: "lifestyle-fulfilling-your-dogs-mind"
      },
      {
        title: "Clarity: How Communication Builds a Confident Dog",
        excerpt: "Even the healthiest, most fulfilled dog will struggle without clear communication. Confusion creates anxiety. Clarity creates confidence.",
        content: `# Clarity: How Communication Builds a Confident Dog

*Even the healthiest, most fulfilled dog will struggle without clear communication. Confusion creates anxiety. Clarity creates confidence.*

Dogs need to understand what's expected of them, what the boundaries are, and what your feedback means. Without that, even the most well-intentioned dog makes mistakes constantly. Everyone gets frustrated. The relationship erodes.

It comes down to one thing: confusion creates anxiety, clarity creates confidence.

## What clarity actually means

Clarity isn't rigid control or military discipline. It's consistent, meaningful communication the dog can rely on.

When your dog knows what your words mean, when they can predict what comes next, they feel secure. They cooperate. They settle. They stop wasting energy guessing what you want and start focusing on actually doing it.

A clear system reduces stress for both of you. It builds real trust. And it eliminates the exhausting guesswork that defines most dog-human relationships. Dogs are intelligent. They're not mind readers. The clarity has to come from you.

## The four windows of daily life

One of the most useful concepts in creating clarity is recognising that dogs naturally shift through different states throughout the day. Instead of expecting the dog to be "on" all the time, or letting them run completely unstructured, you can teach four distinct windows.

**Engagement.** Interactive play and connection. This is where you build relationship, develop drive, and create the foundation for cooperation. The dog is focused on you, ready to interact, ready to work together.

**Exploration.** Off-duty time. Sniffing, wandering, investigating. Self-directed decompression. Dogs need this to process the world through their nose, move at their own pace, and make their own choices.

**Calmness.** Low arousal. Settled. Relaxed. This window is non-negotiable. Dogs need to learn to switch off in the human world. It's not just lying down. It's a real state of mental and physical settling that lets the nervous system reset.

**Structured learning.** Focused effort with clear expectations and clean follow-through. The dog knows that during this time, the cues aren't optional. Concentrated work is expected.

A dog that can move smoothly between all four windows is a dog you can take anywhere. That's the framework for daily life, not just training.

## Markers carry weight

Words like "yes," "wrong," and "no" aren't just instructions. They're communication packages, each delivering several pieces of information in a single moment.

Markers work like pressing the shutter button on a camera. They take a snapshot of the exact second your dog made a choice.

**"Yes."** You made the right choice. Remember this. A reward is coming. The dog learns that specific behaviour earns the good stuff.

**"Wrong."** That wasn't it. No reward coming, but no big deal. Try something else. It's a redirect, not a telling-off. The dog can try again without stress.

**"No."** Stop, and don't do that again. This one has weight because it's followed through with a consequence. Fair, but clear.

The system works because dogs live in the moment. Markers freeze the exact second of the choice. That makes your communication more efficient, fairer, and less emotional. Instead of long explanations or frustrated reactions, you give clean feedback the dog can act on.

## The lead is a conversation

One of the most misunderstood tools in dog training is the lead.

Most people see it as restraint. Used well, it's the opposite. It's an extension of the relationship. An ongoing conversation about direction, pace, and focus.

Teaching the dog to respond to lead pressure rather than just tolerate it changes walks. Battle of wills becomes cooperative navigation. The handler offers soft, clear guidance. No jerking. No dragging. No constant tension. The pressure should feel like conversation, not conflict.

When the dog learns to yield to gentle pressure, to slow when they feel tension, to check in when they're unsure, the lead becomes a calm, reliable bridge. That awareness transfers everywhere else.

When communication is clear, training becomes collaborative rather than adversarial. Your dog becomes an active participant in the learning process because they understand what success looks like and how to achieve it.`,
        imageUrl: "/attached_assets/clear-communication.webp",
        readTime: "9 min read",
        publishedAt: new Date("2025-10-15"),
        tags: ["communication", "clarity", "markers", "four building blocks"],
        slug: "clear-communication-building-confidence"
      },
      {
        title: "Life Skills: Obedience That Holds Up in the Real World",
        excerpt: "With health, lifestyle, and clarity in place, skills come last. They're the visible layer. But they only hold when everything underneath them is solid.",
        content: `# Life Skills: Obedience That Holds Up in the Real World

*With health, lifestyle, and clarity in place, skills come last. They're the visible layer. But they only hold when everything underneath them is solid.*

Skills are the obvious part of training. The cues people see at the park. But they're the last layer for a reason. If the dog is unwell, under-fulfilled, or confused, obedience will always be patchy. Skills sit on top of the framework. They don't replace it.

## What real life skills are

Skills aren't tricks. They're not about dominance or control. They're the dog's ability to navigate the human world without falling apart.

A real life skill is the ability to:
- Focus under pressure
- Pause when needed
- Move with you calmly and safely
- Respond to direction anywhere, anytime

Done properly, obedience isn't a power struggle. It's a shared language. You and the dog cooperating, even when things get loud.

These skills increase freedom. They don't shrink it. A dog with a reliable recall gets more off-lead time. A dog that walks well on lead gets taken more places. A dog that settles on cue is welcome in more environments. Good obedience opens doors.

## The skills every dog needs

Some skills are foundational regardless of breed, age, or temperament.

**Sit and down.** The basics for stillness and focus. Not just postures. Mental states the dog can hold while life happens around them. The reset button when arousal climbs too high.

**Stay and wait.** Patience and self-control. Teaches the dog that sometimes the right move is no move. Prevents the impulsive choices that lead to dangerous or annoying situations.

**Recall.** Coming when called. The most important safety skill there is. It can save your dog's life, and it earns them more freedom in return.

**Loose-lead walking.** Calm navigation, together. Makes walks something both of you actually want to do. Opens up shared adventures, easier vet visits, and stress-free movement through busy areas.

**Place.** Go to a spot, settle, stay there. A tool for managing the moments when you need the dog calm and contained without being shut away. Essential when guests arrive, during meals, or anywhere overstimulation needs somewhere to land.

**Leave it.** Disengage from the thing in front of you. Keeps the dog safe from dangerous items and teaches that not everything interesting is available. Extends to food, objects, animals, and people.

**Thresholds.** Wait for permission at doors, gates, car doors. Prevents escapes. Reduces over-excitement. Creates calmer transitions between environments.

## Build skills through engagement

The most effective way to build skills is through engagement and play. Not force. Not intimidation.

Most skills are best taught when the dog is alert, motivated, and ready to interact. Play, food, and connection make learning enjoyable and create good associations with the work. Dogs learn fastest when they're active participants, not when they're just enduring training sessions.

As the dog matures, expectations naturally rise. But the work stays fair, consistent, and fundamentally enjoyable. That part doesn't change.

## Skills have to travel

A skill that only works in your kitchen is a trick.

Real obedience holds up across environments and emotional states. The dog needs to learn to respond when excited, distracted, tired, anxious, or overstimulated. Otherwise you have a party trick, not a tool.

Your dog should be able to:
- Hold a sit while kids run past at the park
- Come when called even mid-play with another dog
- Walk loose-lead through a busy street
- Stay on a place mat while guests come and go
- Leave tempting food on the ground when asked

That doesn't happen overnight. It needs maintenance. Practice in different places. With different distractions. When the dog isn't in the mood.

## How to build it properly

Reliable skills follow a natural progression. You don't get there by demanding everything at once.

Skills get taught in calm, quiet environments first. The dog needs to succeed before they can be challenged. As the basic behaviour becomes confident, you start adding variables. Different locations. Mild distractions. Higher arousal.

Remember that skills are indeed the final piece of the puzzle, not the starting point. When built on solid foundations of health, mental fulfillment, and clear communication, they become natural expressions of your dog's desire to cooperate and succeed rather than behaviors that must be forced or constantly enforced.`,
        imageUrl: "/attached_assets/good-obedience-in-public.webp",
        readTime: "8 min read",
        publishedAt: new Date("2025-10-22"),
        tags: ["obedience", "skills", "training", "four building blocks"],
        slug: "life-skills-obedience-that-works-everywhere"
      },
      {
        title: "Genetic Drives: A Breed-by-Breed Guide to What Your Dog Actually Needs",
        excerpt: "Your dog's behaviour isn't random. It's thousands of years of breeding aimed at a specific job. Find the job, fulfil it, and everything else gets easier.",
        content: `# Genetic Drives: A Breed-by-Breed Guide to What Your Dog Actually Needs

*Your dog's behaviour isn't random. It's thousands of years of breeding aimed at a specific job. Find the job, fulfil it, and everything else gets easier.*

When dogs don't get appropriate outlets for their natural instincts, they invent their own. Usually badly.

Herding dogs nip at children and chase cars. Hunting dogs tear the house apart looking for "prey." Guardian breeds become overprotective. High-energy breeds develop anxiety and destruction.

The fix isn't to suppress the drive. It's to fulfil it properly.

## The major drive categories

### Herding dogs

**Breeds:** Border Collie, Kelpie, Cattle Dog

**What they're wired for:** Controlling movement. Intense focus. Quick decisions. Close work with a handler.

**Fulfilment activities:**
- Flirt pole games (controlled chase with rules)
- Directional training: left, right, around, through
- Pattern work: weaving cones, set routes
- Impulse control: wait, then go on cue
- Tug with rules, building drive, then teaching "out"

### Hunting and retrieving dogs

**Breeds:** Labrador, Golden Retriever, Spaniels, Pointers, Setters

**What they're wired for:** Finding and retrieving. Using the nose. Water work. Carrying objects gently.

**Fulfilment activities:**
- "Find it" games around the house and yard
- Scent tracking with hidden rewards
- Fetch variations: different objects, distances, surfaces
- Delivery training: bring specific items on cue
- Water games where possible

### Guardian and protection dogs

**Breeds:** Rottweiler, Doberman, Mastiff, German Shepherd

**What they're wired for:** Territory protection. Threat assessment. Physical strength. Loyalty to the family unit.

**Fulfilment activities:**
- Structured tug with clear rules
- Obedience under distraction
- Perimeter walks with appropriate alerting
- Controlled bite work (with professional guidance only)
- Strength work: pulling, carrying, resistance

### Sighthounds

**Breeds:** Greyhound, Whippet, Afghan Hound, Saluki

**What they're wired for:** Chasing fast movement. Short, intense bursts. Visual tracking. Independence.

**Fulfilment activities:**
- Fast lure games with toys on strings
- Sprint-and-rest play
- Visual tracking games (eyes on movement before the chase)
- Coursing where available

### Terriers

**Breeds:** Jack Russell, Fox Terrier, Airedale, Bull Terrier

**What they're wired for:** Digging. Hunting small prey. Solving problems alone. Persistence that doesn't quit.

**Fulfilment activities:**
- Designated digging area (sandbox or dirt patch)
- "Hunt" games with toys buried in sand
- Flirt pole with small prey-like toys
- Puzzle toys with real problem-solving
- Tug and rag games with shaking

### Companion breeds

**Breeds:** Cavalier King Charles, Bichon, Havanese, Pug

**What they're wired for:** Human company. Lower physical drive. Social interaction. Gentle play.

**Fulfilment activities:**
- Food puzzles for mental work
- Easy scent games
- Social training: meeting people and dogs well
- Lap time and gentle handling
- Short training sessions that build confidence

## How to actually use this

### Step 1: Identify the primary drive

Look at the breed background, then watch the dog:
- What do they do when left to themselves?
- What gets them most fired up?
- What behaviour are you constantly trying to stop? That's usually the drive looking for an outlet.

### Step 2: Start small

Pick two or three activities from your dog's category. Try them for a week.
- Keep sessions short, five to fifteen minutes
- End on a high note
- Make it good for both of you

### Step 3: Build from there

Once the dog gets the game:
- Add challenge gradually
- Combine activities
- Use fulfilment before asking for obedience

### Step 4: Make it part of daily life

- Drive work in the morning before breakfast
- Sessions during natural energy peaks
- Use fulfilled drives to power training motivation later

When you honour your dog's genetic blueprint and provide appropriate outlets, you're not just managing behaviour—you're creating a partnership based on understanding and mutual satisfaction.`,
        imageUrl: "/attached_assets/genetic-drives.webp",
        readTime: "12 min read",
        publishedAt: new Date("2025-11-05"),
        tags: ["breed drives", "genetics", "fulfillment", "behaviour", "training"],
        slug: "understanding-your-dogs-genetic-drives"
      },
      {
        title: "The Four Building Blocks: How a Balanced Dog Is Actually Built",
        excerpt: "Health, lifestyle, clarity, skills. In that order. Skip one and the rest falls over.",
        content: `# The Four Building Blocks: How a Balanced Dog Is Actually Built

*Health, lifestyle, clarity, skills. In that order. Skip one and the rest falls over.*

Most dogs aren't broken. They're missing one of four things.

Health. Lifestyle. Clarity. Skills.

When all four are in place, you don't have a "trained dog." You have a dog that feels good in their body, fulfilled in their mind, understood by their owner, and capable in the real world.

That's the foundation everything else sits on.

## The four blocks aren't separate

They're stages of the same build. Each one depends on the one before it.

The order matters more than most people realise.

Train life skills into an unhealthy dog and you'll get unreliable sessions and a frustrated owner. Ask for obedience from an under-fulfilled dog and you'll get constant battles and regression. Train without clear communication and you'll get a confused dog that "knows" the cues but can't apply them. Skip lifestyle and fulfilment and you'll get destructive, restless behaviour no amount of good training will fix.

Build them in order and the work holds. Try to skip steps and it doesn't.

## What a balanced dog actually looks like

When the four blocks are in place, the change is obvious.

**Physically.** They move with confidence. They sleep well. Their energy is steady through the day. They handle touch and grooming without drama.

**Mentally.** They engage when invited. They settle when asked. Curiosity without overwhelm. New situations get handled, not feared.

**Emotionally.** Securely attached without being clingy. Quick to recover from stress. Reactions that match the context. Not over the top. Not shut down.

**In behaviour.** Reliable around distraction. Good independent choices when no one's directing them. Smooth transitions between play and rest. Lives inside household rules without constant enforcement.

That's the picture. That's what's possible when the foundations are right.

## Where to start

Begin with an honest look at where your dog is in each area.

**Health.** Book a proper vet check. Look at diet, sleep, and any signs of pain or discomfort. No training overrides pain.

**Lifestyle.** What is your dog actually wired for? What drives sit underneath the breed? How well are those needs being met day to day?

**Clarity.** How consistent is the system between you and your dog? Where do the mixed messages live? What does "no" actually mean in your house?

**Skills.** Which cues hold up in the real world, and which only work in the kitchen? What's missing?

Then build in order.

Sort the health stuff first. Nothing else lands until the dog feels good. Identify and meet the dog's drives. That's where motivation comes from. Install a clear communication system. Markers, lead pressure, a shared language. Then build the life skills that transfer to the real world.

## The work doesn't stop

This isn't a project you finish.

Health changes as dogs age. Catch problems early. Drives don't disappear. Fulfilment needs to be ongoing, not occasional. Communication systems need reinforcement as new situations come up. Skills need regular use in different places to stay reliable.

A dog that sits in your kitchen but not at the café doesn't have the skill. They have a trick.

## Why it's worth doing properly

Dogs with all four blocks in place become calm because their needs are met. Confident because they understand the world and their place in it. Cooperative because the relationship itself is the reward. Capable because they have skills that hold up when life gets loud.

That's not just better behaviour. That's a better life. For the dog, and for the people who live with them.

Build the blocks. Live the balance.`,
        imageUrl: "/attached_assets/golden-retriever-family-lounge.webp",
        readTime: "12 min read",
        publishedAt: new Date("2025-11-19"),
        tags: ["four building blocks", "balance", "framework", "complete guide"],
        slug: "creating-balance-complete-framework"
      },
      {
        title: "The Four Windows: Why Your Dog Needs to Know How to Switch Off",
        excerpt: "Most dogs are only taught to go. The settle window is the foundation most owners skip — and why it matters before anything else.",
        content: `Your dog can probably sit. It might have a decent recall in the backyard.

But can it switch off?

Not crash from exhaustion. Switch off — move from active to genuinely low-arousal, on cue, in your lounge room, while something interesting is happening nearby.

For most dogs, the answer is no. Not because they're difficult. Because nobody taught them.

## Tired and calm aren't the same thing

Owners often arrive at their first session having already done two walks and a trip to the park. The dog is still wired.

Tired and calm are not the same state. A dog can be physically spent and still unable to settle. What you're seeing in that moment isn't excess energy. It's a dog that's never been given a cue to land on.

Calm is a skill. Like a recall or a loose lead walk, it has to be taught deliberately and expected consistently.

## The four windows your dog moves through

I work with four states in every dog's day.

Ready — engaged, interactive, working with the handler. Play, training, bonded focus. This is where real learning happens.

Free — off duty. Sniffing, wandering, self-directed decompression. The dog gets to be a dog.

Settle — low arousal. Calm. The dog genuinely switches off. Not because it's forced to, but because it understands the expectation.

Work — structured obedience. Non-negotiable follow-through. Positions held until the handler releases them. This is where impulse control is built and where real-world reliability comes from.

Most dogs I see are living in two of these. Ready and Free. Settle and Work are missing.

The result is a dog that's either switched on or completely checked out. It can't calm down on cue. It can't hold a position when it matters. It hits the first distraction and the wheels fall off.

## Why the settle window gets skipped

Because it's invisible until it's missing.

Play is enjoyable, so owners do it. Walks are obvious, so they happen. Obedience is visible — sit, drop, stay — so it gets some attention.

But teaching a dog to genuinely switch off doesn't feel like training. It feels like doing nothing. So it doesn't get done.

What owners miss is that the dog who can settle is the dog who can cope. Cope with a busy café. Cope with guests walking through the front door. Cope with another dog passing on the footpath without reacting. The ability to move into low arousal on cue is one of the most practical things a dog can develop.

## Why this comes before everything else

A dog that can't switch off at home isn't ready for the café. It isn't ready to work reliably outside, because the arousal level is already too high before you've started.

Every dog I work with, regardless of the presenting problem, gets this foundation first. Not because settle solves everything — because a dog that can move into genuine calm on cue is a dog whose nervous system is actually available to work with.

Build the windows at home. Take the work outside from there.

For clients around Ascot, Hamilton and Hendra, outside usually means a café. Racecourse Road has food on every table, so it's where a settle really gets tested. See [dog training in Ascot](https://www.canineconfidence.com.au/dog-training-ascot).

If you're not sure where your dog's gaps are, a free 15-minute phone call is the right place to start.`,
        imageUrl: "/attached_assets/dog-resting-settle.webp",
        readTime: "5 min read",
        publishedAt: new Date("2026-05-18"),
        tags: ["calm", "settle", "behaviour", "training", "foundations"],
        slug: "the-four-windows-switch-off"
      },
      {
        title: "Adolescence: The Hardest Stage No One Warns You About",
        excerpt: "Your once-perfect puppy stopped listening at 9 months. Here's what's actually happening — and what to do before the bad habits become permanent.",
        content: `Your puppy used to come when called. They used to settle. They used to walk on lead without much drama.

Now they ignore you. Now they pull. Now they react to dogs they used to play with happily. And you're wondering what happened.

What happened is adolescence.

## The puppy you raised has left the building

Somewhere between 6 and 18 months, depending on the dog, adolescence kicks in. The brain is rewiring. The body is in a strange middle phase. Not a puppy. Not yet an adult. The hormones are doing what hormones do.

The dog in front of you is genuinely different to the one you had a few months ago. Not because they've forgotten everything. Because the foundations are being stress-tested under new conditions.

This is the stage where most "good puppies" become "difficult dogs." Not because the puppy training failed. Because training that worked in low-distraction environments doesn't automatically hold up against a teenage brain.

## What's actually happening

Three things shift at the same time.

The world becomes more interesting. Smells matter more. Other dogs matter more. The environment has more pull than the owner does. The puppy who used to focus on you now has competing priorities.

Impulse control becomes harder. The brain hasn't fully matured. Adolescent dogs genuinely struggle to override a strong impulse, even when they know what they should do.

Confidence shifts unpredictably. Some adolescent dogs get bolder and start testing. Others get more sensitive and start reacting to things that never bothered them before. Sometimes the same dog does both, in different contexts.

None of this is bad behaviour. It's normal development. But it's also the stage where habits set for life.

## Why this stage matters more than puppyhood

Puppyhood is foundational. Adolescence is where those foundations get tested.

If you taught your puppy to come when called in the kitchen, adolescence is when you find out whether the recall actually holds when there's another dog in the park.

If you taught your puppy to walk on a loose lead in the backyard, adolescence is when you find out whether the lead manners hold when something interesting walks past.

The habits that get practised during this window, good or bad, become the adult dog's defaults.

A dog that practises pulling for six months pulls forever. A dog that practises ignoring recall in adolescence becomes an adult who ignores recall. A dog that practises reactivity at the gate every morning becomes a reactive adult.

The reverse is also true. A dog that gets clean reps of the right behaviour through this stage walks into adulthood with those behaviours locked in.

## What the work looks like at this stage

It's different to puppy work. Less novelty. More proofing. Fewer new commands. More strengthening of the basics under harder conditions.

Engagement gets prioritised. You become the thing the dog wants to check in with, not a distraction from the world. Play and fulfilment do the heavy lifting here.

Impulse control gets built deliberately. Sit and wait at doors. Hold a down while distractions move past. Stay still while the food bowl is being prepared. Small reps, every day, in real contexts.

Boundaries get clarified. The rules that were soft in puppyhood get firmer. Not harsher. Clearer. The dog learns that requests are non-negotiable, and that's actually freeing for them.

## Don't wait it out

The most common mistake at this stage is hoping it passes.

It does pass. Eventually. But it leaves behind whatever the dog has been practising for the last six to twelve months. By the time owners get serious, the habits are usually well-established and the work takes longer than it needed to.

If your dog is in the adolescent window and things are slipping, that's the time to act.

A free 15-minute call is the simplest place to start. I'll talk through what you're seeing, what's normal, and what's worth working on now.`,
        imageUrl: "/attached_assets/naughty-dog-adolescence.webp",
        readTime: "5 min read",
        publishedAt: new Date("2026-05-11"),
        tags: ["adolescence", "puppies", "behaviour", "training", "development"],
        slug: "adolescence-the-hardest-stage"
      },
      {
        title: "Your Dog Isn't Doing It to Spite You",
        excerpt: "Spite isn't in a dog's toolkit. Here's what's actually driving the behaviour — and why the fix is simpler than you think.",
        content: `The bin gets raided the moment you leave the room. The cushion gets destroyed within minutes of you stepping out the door. You catch your dog mid-act and you'd swear they know exactly what they're doing.

It's a natural read. But it's the wrong one.

The spite theory feels logical. It isn't.

Spite requires a dog to understand that a specific action will cause you distress, and to choose that action because they want that outcome. That's a level of social cognition dogs don't have.

Dogs are perceptive. They read body language, tone, and timing better than most owners realise. But reading your mood is very different from engineering revenge.

What looks like spite is almost always simpler: a behaviour that has worked before.

## What's actually driving the behaviour

Dogs learn through consequence. A behaviour that produces something good — food, entertainment, attention, access, relief — gets repeated. A behaviour that produces nothing, or produces something the dog dislikes, fades.

That's the whole system.

Raiding the bin worked once. The food was good. The opportunity came around again. It was tried again. Every time it works, the behaviour gets stronger.

Destroying a cushion is genuinely satisfying for a bored, under-stimulated dog. It uses the mouth, releases tension, and fills time. If nothing stops it, it keeps happening.

Your dog isn't waiting for you to leave because they want to punish you for leaving. They're waiting because your absence removes the one variable that usually interrupts the fun.

That's a management problem and a fulfilment problem. It's almost never a spite problem.

## Why the cause changes the fix

This is where the distinction actually matters.

If you believe it's spite, you focus on corrections after the fact. Stern voice. Frustration. The problem is that the behaviour already happened. The dog got the payoff before the correction arrived. And ten minutes later, the dog can't connect your reaction to something they did while you were gone. They connect it to whatever they were doing when you walked in — which is usually nothing.

So the corrections teach nothing useful. The behaviour continues. The "he knows what he's doing" theory gets reinforced. The cycle runs.

If you understand it's about access, opportunity, and unmet needs, you approach it completely differently.

## What to do instead

Start with management. If the bin is getting raided, move the bin. If the cushions are targets, close the door. This isn't surrendering. It's stopping the behaviour from practising itself into a deeper habit.

Then look at fulfilment. Most destructive behaviour in dogs is a lifestyle problem. The dog is under-stimulated, or not getting enough of what they're actually wired for — chewing, movement, real engagement with their owner. Address the root, and a lot of the surface behaviour resolves without much formal training at all.

Then build structure. A dog with clear routines, real skills, and a strong relationship with its owner has fewer reasons to self-entertain in ways that cause damage.

This doesn't happen overnight. But it builds quickly when the foundations are right.

## Ready to get clear?

If your dog is doing something you can't explain, it's worth getting a real read on what's driving it.

The Initial Canine Success Assessment is a 60-minute in-home session. You walk away understanding what's behind the behaviour, and with a plan to address it.

Start with a free 15-minute call. No pitch. Just a conversation about what your dog actually needs.`,
        imageUrl: "/attached_assets/guilty-dog.webp",
        readTime: "6 min read",
        publishedAt: new Date("2026-05-05"),
        tags: ["behaviour", "dog psychology", "destructive behaviour", "training"],
        slug: "your-dog-isnt-doing-it-to-spite-you"
      },
      {
        title: "Why You Should Let Your Dog Win at Tug",
        excerpt: "The \"never let your dog win\" rule is outdated. Here's what winning actually does for your dog and why it matters for training.",
        content: `You've probably heard it. Never let your dog win at tug. It'll make them dominant, pushy, or hard to control.

It's repeated often enough that most owners just accept it. Then they wonder why their dog has no interest in the game.

## Where the rule came from

The idea sits inside a broader dominance framework that's been largely walked back by anyone paying attention. The thinking went: if the dog wins the toy, it perceives itself as higher in the pack hierarchy and becomes harder to manage.

The evidence for this was always thin. What we do know is that dogs aren't running a social ledger every time they grab a rope toy. They're playing. And play has rules that are a lot simpler than dominance theory suggests.

## What winning actually does

Winning builds confidence. It keeps the dog engaged. It gives the dog a reason to come back.

Think about it from the dog's perspective. If every game ends the same way, you take the toy, the fun stops, the dog loses, what's the incentive to keep playing? Some dogs push through anyway. Many don't. They disengage, they stop offering the game, or they grab the toy and run with it because at least that way they get to keep it for a minute.

The win is what makes the contest worth having. Without it, there's no game. There's just a human taking things off a dog.

## The trap of always winning

Owners who follow the "never let them win" rule often end up with dogs that are flat in play, disengaged in training, or possessive about toys because the only time they get to keep one is when they've stolen it.

That's not a confidence problem. That's a play problem that was trained in.

## How to do it properly

The win needs to feel earned. Hand the toy over too easily and it loses meaning. The dog learns the game has no real contest and the value drops. What you want is a genuine back and forth, some real resistance, and then a genuine victory that could win an Oscar. That sequence is what lights a dog up.

Let them win often. Make them work for it. End the game while they still want more, not after they've lost interest. That last part matters. You control when the game ends, not the dog. That's the structure inside the freedom.

Over time this builds a dog that's keen to play, confident in the contest, and actively looking to engage with you. That dog is easier to train, easier to redirect, and more connected in real-world situations where you actually need their attention.

## Why tug is one of the best training tools you have

The engagement built through tug transfers directly into training. A dog that loves playing with you will work harder, recover faster from mistakes, and stay more focused under distraction.

Tug also gives you a non-food reward that works in environments where food doesn't. High-distraction walks, reactive triggers, anywhere the dog's arousal makes treats irrelevant.

Most of the dogs I work with, tug becomes a core part of the training. Not as a side note but as the engine.

If your dog has gone flat in play or won't engage with toys, it's worth looking at whether the game has ever actually been worth playing for them.

A free 15-minute call is a good place to start. canineconfidence.com.au`,
        imageUrl: "/attached_assets/tug-game-dog-trainer.webp",
        readTime: "5 min read",
        publishedAt: new Date("2026-06-01"),
        tags: ["play", "tug", "training", "engagement", "behaviour"],
        slug: "why-you-should-let-your-dog-win-at-tug"
      },
      {
        title: "Stubborn Dogs Aren't the Problem",
        excerpt: "Plenty of dogs are stubborn. That's not what's holding training back. Here's what stubbornness actually tells you, and what to do with it.",
        content: `There's a sentence I hear in nearly every initial assessment. "My dog is stubborn." Sometimes it's said with a laugh. Sometimes with frustration. Sometimes it's the thing that finally pushed the owner to ring me.

I never argue with it. Plenty of dogs are stubborn. The issue isn't whether the label is true. The issue is what owners do with it once they've decided it fits.

## Stubborn isn't a flaw, it's information

Selection pressure made certain breeds independent on purpose. Terriers had to make decisions underground without input from the handler standing on the surface. Scent hounds were bred to commit to a track even when called off it. Livestock guardians were built to assess a threat and act before the shepherd noticed. That's not bad behaviour. That's the job they were drawn for.

Plenty of family dogs without working credentials are stubborn too. A two-year-old Staffy who's spent eighteen months learning that ignoring a recall ends with a treat thirty seconds later has every reason to keep ignoring. From the dog's perspective, they're not being difficult. They're being consistent.

So when an owner tells me their dog is stubborn, I usually agree. The dog isn't wrong. They're working the system that's been built around them.

What gets owners stuck is treating the label as the answer.

"My dog is stubborn" can become the explanation for everything. Why recall doesn't hold. Why the dog ignores them at the park. Why three different trainers haven't shifted the behaviour. Stubbornness becomes a personality fact, like brown eyes or floppy ears, and the conversation stops there.

But stubbornness isn't a fixed trait. It's a signal. It tells you something specific about what the dog values, where your leverage is short, and what they've already learned works.

A dog who blows off recall at the park isn't broken. They're showing you that the squirrel, the smell, or the other dog is worth more than what you're holding. That's useful. Now you know where the gap is.

## What "stubborn" actually tells you

In practice, stubborn usually means one of three things.

**The dog doesn't value what you're offering in this moment.** Treats matter at home where there's nothing else going on. At the park, surrounded by every smell in Brisbane, a piece of kibble doesn't compete with the environment. The reward you've picked is too small for the job.

**The dog has practised getting their way.** Behaviour that's been reinforced gets repeated. If pulling on the lead has worked for two years, pulling is the default strategy. The dog isn't being defiant. They're using what works.

**The dog doesn't actually understand what you're asking.** Most dogs know "sit" in the kitchen. Fewer know "sit" on a slippery cafe floor with traffic going past. The cue hasn't generalised. From the dog's side, your request might as well be in a different language.

None of this is a character flaw. All of it is fixable.

## Building leverage instead of fighting the label

The work starts with the relationship.

I find what each dog actually values. For some dogs it's food. For others it's a tug toy. For a lot of the strong-willed ones, it's the chance to chase, fight a rag, or run hard at something. Once I know what lights them up, I've got currency.

Then I build clarity. The dog learns what each cue means, in stages, in environments that get gradually harder. Sit at home. Sit at the front door. Sit on the footpath. Sit at the cafe. Not all at once. Step by step, until the cue holds in the noise.

And I stop reinforcing the patterns that aren't serving them. Not with punishment. With clean information. The behaviour that used to work doesn't anymore. The new one pays.

A stubborn dog who understands the conversation, sees the value, and gets honest feedback usually softens fast. Not because they've changed personality. Because the system around them finally makes sense.

## Where to start

If your dog is described as stubborn often enough that it's become the explanation, the issue isn't the dog. It's the gap between what you're asking and what they're understanding. Increase the motivation and make it simple.

That's a fixable gap. The free phone consult is where I'd start. No commitment, just a conversation about what's actually going on.`,
        imageUrl: "/attached_assets/stubborn-dog-pulling.webp",
        readTime: "5 min read",
        publishedAt: new Date("2026-05-25"),
        tags: ["behaviour", "training", "stubbornness", "motivation"],
        slug: "stubborn-dogs-arent-the-problem"
      },
      {
        title: "Why Socialising Your Puppy Has Nothing to Do With Meeting More Dogs",
        metaTitle: "Why Socialising Your Puppy Has Nothing to Do With Meeting More Dogs | Canine Confidence Brisbane",
        excerpt: "Most puppy socialisation advice is wrong. Here's what your puppy actually needs to build real confidence in Brisbane's busy suburbs.",
        content: `Most puppy owners have heard the same advice: get your puppy out there, let them meet as many dogs and people as possible, and the rest will sort itself out.

It sounds reasonable. It's mostly wrong.

## What Does Socialisation Actually Mean?

Socialisation isn't about volume. It's about how your puppy processes the world around them. The goal is a dog who can see something unfamiliar and move on without falling apart. Not a dog who needs to interact with every person, dog, and distraction they encounter.

There's a difference between a puppy who's been exposed to the world and a puppy who's learned to handle it.

## Why More Dogs Doesn't Mean More Confidence

When you let a puppy greet every dog they see, you're not building confidence. You're building a pattern. Your puppy learns that other dogs are always accessible, always exciting, and worth pulling toward on every walk.

By adolescence, that pattern becomes a problem. A dog who expects to get to every dog on lead will start reacting when they can't. What looked like sociability at 10 weeks becomes frustration reactivity at 8 months.

The other risk is flooding. Too many experiences, too fast, without time to process. A puppy who's overwhelmed doesn't learn that the world is safe. They learn that the world is a lot — and start shutting down or overreacting to manage it.

## What a Well-Socialised Puppy Really Looks Like

A well-socialised puppy notices things and moves on. That's it.

They see a dog across the street, register it, and keep walking. They hear a loud noise, flick their ears, and get on with it. They walk into a new environment, sniff around, and settle.

That calm, curious neutrality is the goal. Not enthusiasm. Not indifference. Neutrality.

## How to Expose Your Puppy to the World Without Overwhelming Them

Let your puppy observe before they interact. Sit near a busy footpath. Watch dogs from across the oval. Walk through a shopping centre car park without stopping to greet anyone.

Watch their body language. Ears forward and relaxed, curious movement, easy breathing — that's a puppy processing well. Whale eyes, tight body, tucking back — that's a puppy who needs more distance, not more exposure.

The rule of thumb: if they can't settle and recover in the environment, the environment is too much. Pull back, find the distance where they're comfortable, and work from there.

You also want to remain your puppy's main source of engagement. Occasional well-managed interactions with calm, appropriate dogs are fine. But if every walk revolves around greeting other dogs, you've handed that role to every stranger's pet.

## What to Do If Your Puppy Is Already Struggling

If your puppy barks, lunges, or shuts down around other dogs, that's information. It doesn't mean you've failed. It means the foundations need attention before the exposure continues.

Start at home. Build confidence through play. Establish clear communication. Then reintroduce the world at a pace your puppy can actually handle.

If you're in Northside Brisbane and want help getting this right, the Confident Start Program is six private in-home sessions designed specifically for puppies. I work on confidence, play, how your puppy learns, and how to navigate the hard moments of the first year.

Book directly at canineconfidence.com.au.`,
        imageUrl: "/attached_assets/puppy-watching-park-socialisation.webp",
        readTime: "6 min read",
        publishedAt: new Date("2026-06-15"),
        tags: ["puppy", "socialisation", "confidence", "puppy training", "Brisbane"],
        slug: "puppy-socialisation-not-about-meeting-more-dogs"
      },
      {
        title: "Why Your Dog Ignores You on Walks (and the Two-Minute Fix Before You Leave the House)",
        metaTitle: "Why Your Dog Ignores You on Walks — Two-Minute Fix | Canine Confidence Brisbane",
        excerpt: "Why dogs tune out on walks, and the simple routine that fixes it before you even leave the house.",
        content: `Your dog sits perfectly in the kitchen. The second the lead comes out, it's a different animal. Pulling at the door, spinning, dragging you down the driveway before you've even locked it behind you.

You've probably been trying everything you can, when walking. You've just been starting the walk in the wrong place.

## Why the first ten seconds matter

Most owners think a walk starts when they step outside. It actually starts the moment the lead touches the collar. That's the first signal your dog gets that something's about to happen, and it's the first chance you have to decide who's setting the tone.

If the dog drags you out the gate, that's the whole walk decided already. You spend the next forty minutes managing a dog that's already over threshold, instead of walking one that's checked in with you.

## What's actually happening

Dogs are quick to read patterns. If lead on always means rushing straight out the door, the dog learns that sequence and runs it every time. Excitement builds before you've even left the house, and there's nothing to bring it back down.

This isn't about obedience for its own sake. It's about giving the dog a moment to switch from "off duty" to "engaged with you" before the world outside gives it a hundred other things to focus on instead.

## The two-minute fix

Before you open the door:

- Clip the lead on.
- Ask for a sit.
- Wait a beat. A few seconds of stillness is enough.
- Release and walk out together, not the dog first.

That's it. You're not asking for a long down-stay or a complicated routine. You're asking for one small moment of focus before the door opens, so the dog leaves the house with you, not ahead of you.

If your dog won't sit calmly with the lead on, that's useful information too. It usually means the excitement is already too high before you've started, and that's worth working on specifically rather than pushing through it.

## How this carries into the rest of the walk

A dog that checks in with you at the door is far more likely to check in with you at the letterbox, the corner, the dog across the street. You haven't just fixed the first ten seconds. You've set the expectation for the whole walk.

It won't fix everything overnight. But it's the easiest, fastest change most owners can make, and it's usually the first thing I work on with a new client because everything else builds on it.

If you're around Northgate, Nundah or Kalinga, the [Kalinga Park Walk and Train](https://www.canineconfidence.com.au/dog-training-northgate) sessions build on this exact routine before hitting the bikeway, where the real distractions are.

If your dog's walks start like a wrestling match and you're not sure where to start untangling it, a free fifteen-minute call is the easiest first step. I'll talk through what's actually happening and whether Walk and Train or a coaching session is the better fit for where you're at.`,
        imageUrl: "/attached_assets/why-your-dog-ignores-you-on-walks.webp",
        readTime: "4 min read",
        publishedAt: new Date("2026-06-22"),
        tags: ["walks", "leash walking", "training", "behaviour", "quick tips"],
        slug: "why-your-dog-ignores-you-on-walks"
      },
      {
        title: "Your Dog Isn't the Problem. It's Having a Problem.",
        metaTitle: "Why Your Dog Acts Out — and What's Actually Missing | Canine Confidence Brisbane",
        excerpt: "Jumping, chewing, digging, barking — most Brisbane dog behaviour problems come down to one thing. Here's what your dog actually needs, and where to start.",
        content: `Most behaviour people call "crazy" is just an unmet need wearing a dog suit.

Jumping on furniture. Chewing things they shouldn't. Digging holes in the backyard. Barking at everything. Pulling so hard on the lead the walk becomes a battle.

These aren't personality traits. They're outputs. What the dog does when nobody has set up a framework for what to do instead.

## Why "difficult" dogs usually aren't

In six years of working with dogs across Brisbane, the pattern is consistent. The dog labelled difficult, destructive, or just plain crazy is almost never actually any of those things. They're a dog, in a home that wasn't set up for a dog.

That's not a criticism of owners. Most people get a dog without anyone telling them what dogs actually need beyond food, water, and walks. And walks, as it turns out, only cover one part of the picture.

## The four things dogs need to function

Dogs need four things to live well and behave predictably:

**Physical fulfilment.** Not just exercise, but the right kind for their breed and drive level. A walk around the block doesn't cut it for a working breed with a high activity drive. They need something that actually depletes the tank.

**Mental engagement.** Dogs are problem-solvers. When nothing in their environment gives them a problem to solve, they make one. Usually involving your furniture.

**A clear communication system.** Dogs aren't born understanding what we want. They need a consistent language: a marker for right, a marker for wrong, and the patience to teach them both. Without it, the dog is guessing. Guessing dogs are stressed dogs.

**An outlet for breed drives.** A Staffy needs to tug. A Border Collie needs movement-based training or a mental challenge to work through. A Beagle needs to sniff. When those drives have nowhere to go, they find somewhere. It's not optional for the dog. It's just biology.

## What happens when the needs aren't met

The energy goes somewhere. It always does.

Chewing is often understimulation. Jumping is often unmet drive. Barking at the fence is often a dog that's been left to pattern that behaviour because there was nothing else to do. Reactivity on the lead is sometimes arousal that was never taught to come down.

None of this is malice. Dogs don't misbehave to frustrate you. They respond to what their environment is asking of them, and when the environment is offering nothing, they get creative.

## This isn't a training problem. It's a setup problem.

This is the part most people miss. Training the dog to stop jumping, stop barking, stop pulling is one layer. But if the underlying needs aren't being met, you're chasing symptoms.

Addressing the setup means asking: what does this dog actually need, and is the daily routine providing it? Often the answer changes everything without a single formal training session.

That said, you still need the communication system. Because once the needs are met, you need a way to direct the dog toward the right behaviour when it matters.

## Where to start

Start with observation. Watch the dog for a week. When does the behaviour happen? What did the day look like before it? What's missing?

If you're a dog owner in north Brisbane and something on this list sounds familiar, the free 15-minute call exists for exactly that. No pitch. Just an honest answer about what your dog actually needs.

Based in Boondall, I work with dogs and owners across Brisbane's north side.

Book via the link in the menu.`,
        imageUrl: "/attached_assets/dog-unmet-needs-brisbane.webp",
        readTime: "4 min read",
        publishedAt: new Date("2026-06-08"),
        tags: ["behaviour", "unmet needs", "Brisbane", "dog training"],
        slug: "why-dogs-act-out-unmet-needs-brisbane"
      },
      {
        title: "Why I Use Different Dog Training Tools for Different Dogs in Brisbane",
        excerpt: "A Northside Brisbane dog trainer explains how he matches training tools — flirt poles, flexi leads, tugs and more — to the job each dog needs, not a one-size-fits-all kit. Because the question isn't 'what's the best tool.' It's 'what job do I need this tool to do, for this dog.'",
        content: `# Why I Use Different Dog Training Tools for Different Dogs in Brisbane

*A Northside Brisbane dog trainer explains how he matches training tools — flirt poles, flexi leads, tugs and more — to the job each dog needs, not a one-size-fits-all kit.*

## Why doesn't every dog get the same training tools?

Because the question isn't "what's the best tool." It's "what job do I need this tool to do, for this dog."

Sometimes that means two very different dogs end up using the same tool for opposite reasons.

## What's actually in my kit, and why

**Flirt pole.** First thing out of the bag with a lot of new dogs. A high-drive dog chases it because it moves like prey. A nervous dog uses the exact same tool to engage with me from a safe distance, no pressure to come close. Same toy, two different jobs. The pole and rope also do the movement work for me, so I'm not manufacturing the same energy a tug would need.

**Flexi lead.** My favourite tool, and the most misunderstood. Used with a bit of common sense, it gives the dog real freedom to sniff and explore while I still have instant pressure on the collar the moment I need it. That combination solves more leash walking problems than people expect.

**Drag line.** Light, long, dragging behind the dog during play or back-tied work. Lets me redirect or interrupt without grabbing the dog or the collar.

**Biothane leads.** Can be glamorous but I love them because they are functional. Rinses clean, doesn't hold water, sand or smell, survives Brisbane humidity.

**Chuckit! Kick It ball and Starmark Swing 'n Fling Chewball.** Some dogs ignore every toy you put in front of them until one of these clicks. The Chewball in particular is close to indestructible — floats, bounces, works for tug or fetch.

## How do you know which tool a dog actually needs?

You watch the dog, not the trend. That's what the Initial Canine Success Assessment is built around — figuring out what actually motivates your dog before we build a plan around it.

Tristan`,
        imageUrl: "/attached_assets/cleo-ball.webp",
        readTime: "3 min read",
        publishedAt: new Date("2026-06-29"),
        tags: ["tools", "equipment", "Brisbane", "dog training", "flirt pole"],
        slug: "right-tool-for-the-right-dog-brisbane"
      },
      {
        title: "What Cavoodle Owners Get Right (and What Catches Most People Out)",
        excerpt: "A Northside Brisbane trainer on what Cavoodles actually need, and the trait that trips up even switched-on owners.",
        content: `# What Cavoodle Owners Get Right (and What Catches Most People Out)

## Every Cavoodle is really two dogs. Poodle and Cavalier, blended.

Different jobs, different wiring, blended into one dog.

Cavoodles aren't bred to a fixed standard. That's why two Cavoodles from the same litter can land completely differently on the drive spectrum.

The mix is why Cavoodles are everywhere in Brisbane. It's also why so many owners get surprised six months in.

## The poodle side wants a job

Poodles were bred to retrieve, problem-solve, and work closely with a handler all day.

The more poodle in your dog, the more that shows up. Not as bad behaviour. As a dog that needs its brain used, not just its legs.

Running covers the body. It doesn't cover the mind. Scent work, short training sessions, and structured play do the rest.

Skip that part, and the same intelligence turns into barking, chewing, or a dog that won't settle.

## The cavalier side wants you

Cavaliers were bred purely for companionship. Built to stay close, built to bond hard.

That's the trait everyone falls in love with. It's also the trait behind most of the separation anxiety and velcro behaviour I see in this breed.

The dog isn't broken. It's doing exactly what it was bred to do, in a world that expects it to also cope alone for eight hours a day.

## Where it actually goes wrong

Most owners give plenty of affection. Most give plenty of exercise.

What's usually missing is mental work and calm alone time. Those two things don't come naturally to most households, so they get skipped.

When they're missing, barking, chewing, and reactivity often follow.

## What actually works

Three things, done consistently:

- **Mental work daily.** Scent games, short training reps, a bit of structured engagement. Five minutes counts.
- **Calm alone time, taught early.** Not ignored, not flooded. Built gradually, so being alone stops feeling like a threat.
- **Clear communication.** A dog that understands what's expected feels less anxious day to day.

## The window that matters

The first year is when these habits set. Not because older dogs can't learn. Because it's easier to build the right pattern early than to unwind the wrong one later.

If you've got a Cavoodle under 12 months, this is the easiest window you'll get.

Tristan`,
        imageUrl: "/attached_assets/cavoodle-running.webp",
        readTime: "5 min read",
        publishedAt: new Date("2026-07-07"),
        tags: ["Cavoodle", "breed drives", "puppy", "behaviour", "Brisbane"],
        slug: "what-cavoodle-owners-get-right"
      },
      {
        title: "Why Nothing's Worked Yet (And It's Probably Not Your Dog)",
        metaTitle: "Why Nothing's Worked Yet (And It's Probably Not Your Dog) | Canine Confidence Brisbane",
        excerpt: "Tried three trainers and your dog is still reactive? The problem usually isn't your dog — it's that no single method has ever been run for long enough to take hold.",
        content: `# Why Nothing's Worked Yet (And It's Probably Not Your Dog)

If you've tried three trainers and your dog is still reactive, the natural conclusion is that your dog is the hard case.

It's usually not.

What I see far more often is a dog that's had five different systems applied to it in eighteen months, none of them for long enough to take hold.

## Why methods stop working when you mix them

Dogs learn by prediction. This happens, then that happens. Every time. That predictability is the whole mechanism.

A marker word only means something because it has been followed by the same outcome, reliably, dozens of times. Lead pressure only means something because releasing it has consistently followed the dog moving the right way. Take away the reliability and you haven't got a weaker version of the system. You've got no system.

When an owner runs three approaches at once, the dog isn't getting three chances to learn. It's getting a feedback stream with no pattern in it. So it stops treating your input as information and starts making its own decisions. Which is exactly the behaviour that brought you to a trainer in the first place.

## Why owners end up here

Nobody does this out of laziness. It happens because the advice is loud and contradictory, and because a dog with a problem creates urgency.

You try something. It doesn't work in the first fortnight. Something in your feed says the opposite. So you switch. Then you switch again. Each switch feels like progress because it feels like action.

From the dog's side, nothing has been consistent long enough to be learnable.

## What to do instead

Pick one approach and run it properly for four weeks. Not four weeks of when you remember. Four weeks of daily, short, unglamorous repetition.

Keep the sessions small. Five minutes, several times a day, folded into things you already do. Meal times, doorways, the walk you were taking anyway. Long sessions are where consistency goes to die, because they need time you don't have.

Judge the method on trend, not on individual days. Dogs have bad days for reasons that have nothing to do with training. What you're looking for over four weeks is a line that's heading in the right direction, not a straight climb.

If you're going to change approach, change all of it, deliberately, and start the clock again. Don't graft the new thing onto the old thing.

## When you genuinely can't do the reps

Some weeks aren't available. Shift work, small kids, a job that swallows daylight. That's real, and pretending otherwise is how programs fail quietly.

That's what the In-Home Day Train is for. Thirty minutes, at your place, me doing the reps with your dog while you're at work. It keeps the frequency up when your calendar won't allow it.

## The short version

Your dog is not resistant to training. It's resistant to confusion.

One method. Short reps. Every day. Four weeks.

Most of the dogs I'm told are hopeless just haven't had that yet.

Tristan`,
        imageUrl: "/attached_assets/why-nothings-worked-yet.webp",
        readTime: "4 min read",
        publishedAt: new Date("2026-07-27"),
        tags: ["consistency", "training", "behaviour", "reactivity"],
        slug: "why-nothings-worked-yet"
      },
      {
        title: "Frustration or Fear? Why the Difference Changes Everything",
        metaTitle: "Frustration or Fear? Why the Difference Changes Everything | Canine Confidence Brisbane",
        excerpt: "Reactive dogs aren't all the same. Frustration and fear look similar on lead but need almost opposite handling — here's how to tell them apart.",
        content: `# Frustration or Fear? Why the Difference Changes Everything

Most owners describe their dog the same way. Reactive. It barks, lunges, or loses its mind at other dogs on lead.

But reactive isn't one thing. It's a symptom, and the two most common causes underneath it need almost opposite handling.

## The tell

Watch your dog off lead around other dogs, at a park, in a yard, wherever they get genuine freedom to move. If they're calm, social, and easy in that setting, and the trouble only shows up once a lead is clipped on, that's usually frustration, not fear.

Fear tends to show up everywhere. On lead, off lead, at a distance, up close. It's a consistent response to the trigger itself, not to the restraint.

Frustration is more specific. The dog has the social skill. It's demonstrated it, off lead, repeatedly. What it's lost is the ability to express that calm state while attached to a lead it can't control the way it wants to.

## Why the distinction changes the plan

A fearful dog needs its confidence built up gradually, starting well under whatever distance currently causes a reaction, before anything else gets layered on top.

A frustrated dog doesn't need that same rebuild. The skill already exists, you've watched it happen off lead. What's missing is the ability to access that skill under a different set of conditions. That's often a faster problem, because you're restoring something rather than constructing it from zero.

Treat a frustrated dog like a fearful one and you'll move too slowly, adding unnecessary distance and time to something that could shift much quicker. Treat a fearful dog like a frustrated one and you'll push too hard, too fast, and make things worse.

## Where threshold management fits

Whichever type you're dealing with, threshold management (keeping enough distance from the trigger that the dog stays under its reaction point) has a role. It stops the situation escalating while the real work happens underneath it.

But it's a tool, not the finish line. I see plenty of owners who've managed a reactive dog carefully for a year or more and are still managing it, because nobody addressed what was actually driving the reaction. Distance and avoidance were doing all the work, indefinitely.

The dogs who actually stop needing that level of management are the ones where the foundations underneath get fixed. Fulfilment, so the dog isn't wound tight before it even sees the trigger. Trust, so it'll take direction from you under pressure instead of making its own decision. Clear communication, so it understands what you're asking and what's expected. Impulse control, so it can hold itself together in the moment that matters.

## The short version

Reactive isn't a diagnosis, it's a description. What's underneath it, fear or frustration, changes everything about how you fix it. And however you fix it, threshold management should be the thing that buys you time, not the thing you're still relying on a year later.

Tristan`,
        imageUrl: "/attached_assets/frustration-or-fear.webp",
        readTime: "4 min read",
        publishedAt: new Date("2026-08-03"),
        tags: ["reactivity", "behaviour", "fear", "training"],
        slug: "frustration-or-fear-reactive-dogs"
      },
      {
        title: "Release Markers and \"Wrong\": The Missing Skill for Everyday Owners",
        metaTitle: "Release Markers and \"Wrong\": The Missing Skill for Everyday Owners | Canine Confidence Brisbane",
        excerpt: "Most impulse control problems come down to communication, not training. Here's how two simple markers, a release word and a \"wrong\" word, give your dog the clarity it's been guessing without.",
        content: `# Release Markers and "Wrong": The Missing Skill for Everyday Owners

Most impulse control problems come down to communication, not training.

I see this constantly. An owner tells me their dog "just doesn't listen," but when I watch the pair together, the dog isn't ignoring anything. It genuinely doesn't know what's being asked. There's no consistent feedback system in place, so the dog is guessing, and guessing wrong half the time.

The fix is clarity, and the fastest way to build it is with two markers: a release marker and a "wrong" marker.

## What a release marker actually does

A release marker ("Yes" or "Get it") tells the dog three things in one word: that was correct, a reward is coming, and the position or task is now over. That's a full information packet, delivered in one word.

Without a release marker, dogs are left to guess when a behaviour is "done." That's where you see dogs breaking a sit early, or never really settling because they don't know when they're allowed to relax.

## Where "wrong" fits in

"Wrong" is a neutral, no-reward marker. Say it the moment the dog doesn't have success in what it's doing, and it means: that one didn't work, try again. No lead pop, no raised voice, no drama attached.

Dogs learn efficiently when they get three pieces of information: what worked, what didn't, and what to stop entirely. Most owners only have one tool, praise, and default to silence or frustration for everything else. That leaves the dog guessing, and it's an unfair system to train under.

Add "wrong" to the mix and the dog gets a clean signal that something didn't land, with zero threat attached. It keeps trying instead of shutting down or guessing wildly. You can start using it straight away, alongside "Yes", right from day one.

## Why this builds leadership, not just obedience

Here's the part most owners miss. This pairing does more than teach commands. It builds authority.

A dog that understands clean, consistent feedback doesn't need to be dominated into compliance. It needs a leader worth following, one who's predictable and fair every single time. Real leadership with a dog runs on consistency, not force.

Dominance as a concept is real. You'll see it play out in most social species, dogs included. But dominance and harshness are two different things, and a lot of last century's training got that distinction wrong. You can hold real authority with a dog without ever needing to intimidate it.

## Where this pairing stops

I want to be straight about the limits here. Release and "wrong" markers are the starting point, not the whole toolkit. Some dogs, especially further down the reactivity end of things, need more than two markers alone will provide. But for the average owner dealing with everyday impulse control, jumping on furniture, not settling, ignoring a sit, this pairing solves most of it.

## Getting started

Use both markers from the start. Say "Yes" and reward within two seconds every time your dog gets something right. Say "Wrong" the moment it doesn't have success, pause, and let it try again. No consequence beyond the missed reward.

Keep your tone flat and identical every time you use each marker. Consistency is what gives these words meaning.

Two markers. Clean feedback. Real communication with your dog starts here.`,
        imageUrl: "/attached_assets/release-markers-and-wrong.webp",
        readTime: "5 min read",
        publishedAt: new Date("2026-08-10"),
        tags: ["communication", "markers", "impulse control", "training", "behaviour"],
        slug: "release-markers-and-wrong"
      },
      {
        title: "Tired Isn't the Same as Fulfilled",
        metaTitle: "Tired Isn't the Same as Fulfilled | Canine Confidence",
        excerpt: "A walk can tire your dog's legs without meeting the needs driving their behaviour. Here's what fulfilment actually looks like and two changes you can make this week.",
        content: `# Tired Isn't the Same as Fulfilled

I see the same walk almost every week. It's not failing because owners don't care. It's failing because it was never built around what the dog actually needs.

## The Walk That Isn't Working

Picture the average walk. Same block, same route, same twenty minutes. Dog on a tight lead, corrected for every sniff, moved past anything interesting because staying glued to your side has come to mean "good dog."

That walk covers exercise. Not much else.

Dogs are wired to sniff, explore, and choose their own path. Heel-only walking removes all of that. The dog gets tired legs and nothing for the mind.

In my professional opinion, walking a dog at heel for the entire walk and calling it enough is convenience training. It suits the owner. It rarely suits the dog.

## "Tired Dog Is a Good Dog" — The Line That's Wrong

The advice sounds sensible on the surface. Wear the dog out, and the barking, the reactivity, the zoomies at 9pm all settle down.

In practice, exercise alone builds fitness. A dog walked hard every day gets fitter. A fitter dog has more stamina, more energy, and less patience for boredom. Often that's a harder dog to live with, not an easier one.

Physical fatigue without mental fulfilment still needs an outlet. Barking. Digging. Reactivity. Restlessness at the end of the day. The energy has to go somewhere.

## What Fulfilment Actually Looks Like

Every dog carries some version of a working drive, whether they've ever had a job or not. Herding breeds want to control movement. Hunting breeds want to track and retrieve. Guarding breeds want a job with purpose. Even the most laid-back companion breed wants a task that matches its nature.

In my method, I look at what a dog was bred for before I look at how tired they are. Ten minutes of the right kind of engagement does more for calmness than an hour of laps. Sniffing games. Tracking. Tug with rules. A flirt pole session. Whatever matches the individual dog in front of me.

Fulfilled dogs settle because the actual need got met, not because they ran out of energy.

## Two Changes This Week

**Give them choice on the walk.** A long line and an open space costs nothing. Ten minutes of loose lead walking at your pace, then ten minutes on a long line where your dog picks the direction. Heel still has a place, for focus and safety. It shouldn't be the entire walk.

**Match the activity to the drive.** Work out what your dog was bred for, then give them ten minutes of it a day. That's the difference between a tired dog and a fulfilled one.

## Where to Start

If you're not sure what your dog's actual drive is, or the walk changes alone haven't shifted anything, that's exactly what the Initial Canine Success Assessment sorts out. One session, sixty minutes, a clear picture of what's missing and a plan to fix it.`,
        imageUrl: "/attached_assets/tired-isnt-the-same-as-fulfilled.webp",
        readTime: "4 min read",
        publishedAt: new Date("2026-08-19"),
        tags: ["walks", "mental fulfilment", "breed drives", "enrichment", "dog training"],
        slug: "tired-isnt-the-same-as-fulfilled"
      },
      {
        title: "Is Punishment Bad in Dog Training? A Dog Trainer’s View",
        metaTitle: "Is Punishment Bad in Dog Training? | Canine Confidence",
        excerpt: "A North Brisbane dog trainer explains what punishment actually means in dog training, when consequences can be fair and useful, and why good training needs more than rewards or corrections alone.",
        content: `# Is Punishment Bad in Dog Training? A Dog Trainer’s View

The word **punishment** causes more arguments in dog training than almost anything else.

Some people believe it should never be used.

Others build almost their entire training system around correcting unwanted behaviour.

I don’t agree with either extreme.

I use punishment in dog training.

I also use food, play, freedom, reinforcement, management, enrichment, relationship-building and teaching.

Because good dog training isn’t about choosing a team.

It’s about understanding the individual dog in front of you and helping them function successfully within their family.

## What does punishment actually mean in dog training?

In behavioural science, punishment has a much narrower meaning than it does in everyday conversation.

Punishment is defined by its effect:

**a consequence that makes a behaviour less likely to occur again.**

There are two broad categories.

**Positive punishment** means something is added after a behaviour and the behaviour decreases.

**Negative punishment** means something the dog wants is removed and the behaviour decreases.

The words *positive* and *negative* here don’t mean good and bad.

They mean **adding** or **removing** something.

For example, if a dog repeatedly jumps during play and the game immediately stops, losing access to the game may reduce the jumping.

That would be negative punishment if the jumping subsequently decreases.

A leash correction intended to reduce an established unwanted behaviour would be an example of positive punishment if it successfully reduces that behaviour.

That technical definition is very different from the everyday image people sometimes associate with the word punishment.

Punishment does not automatically mean hurting, frightening or intimidating a dog.

## Why I believe dogs sometimes need consequences

Reinforcement is incredibly powerful.

If I want a dog to sit, walk nicely, come when called, settle, engage with their owner or make another good decision, I want to make that behaviour worthwhile.

That’s why I use food, play, praise, toys, exploration and access to things the dog values.

But teaching a dog what **does work** doesn’t automatically mean every other behaviour should remain consequence-free.

Consider a dog that has already been carefully taught not to rush through the front door.

The dog understands the boundary.

They know what behaviour earns access outside.

If that dog chooses to barge through the doorway, I don’t believe the owner is doing anything wrong by communicating that the choice was unacceptable.

The same principle may apply to behaviours such as:

- repeatedly jumping on people
- stealing food
- breaking established household boundaries
- pulling towards distractions
- refusing a well-understood cue
- unsafe behaviour around roads or doors
- ignoring a trained recall

The important phrase there is **well understood**.

Correcting a dog for something they haven’t actually learned is not fair training.

## Teaching must come before accountability

This is one of the most important distinctions I make with clients.

There is a difference between:

**“My dog doesn’t know.”**

and

**“My dog knows, but isn’t doing it.”**

Those are different training problems.

If a dog hasn’t learned what “place” means, punishing them for leaving the mat makes little sense.

If a young puppy doesn’t understand loose-lead walking, correcting them every few steps doesn’t magically provide that understanding.

If a reactive dog is overwhelmed, frightened or unable to think around another dog, simply increasing punishment may completely miss the underlying problem.

Before accountability becomes reasonable, the dog needs clarity.

I want to teach the behaviour first.

Then practise it.

Then gradually introduce distractions.

Then make sure the dog actually understands what the cue or boundary means.

Only then can we fairly start talking about consequences for deliberately ignoring it.

## Punishment should never replace understanding the dog

One of the biggest mistakes in dog training is reducing every problem to obedience.

A dog that constantly destroys the house might be under-stimulated.

A dog that explodes at other dogs might be frightened, frustrated, over-aroused or lacking appropriate exposure.

A dog that pesters its family constantly might have no idea how to settle.

A dog that ignores its owner outside might have learned that everything in the environment is more rewarding than the person holding the lead.

Simply correcting those behaviours without addressing the underlying picture is incomplete training.

At Canine Confidence, I look at several layers of the dog’s life:

**Health**

Pain, illness, sleep and physical wellbeing can influence behaviour.

**Lifestyle and fulfilment**

Dogs need appropriate outlets for movement, play, sniffing, exploration and breed-relevant behaviour.

**Clarity and communication**

The dog should understand what behaviours work, what doesn’t, and what the owner’s signals actually mean.

**Skills**

Recall, loose-lead walking, settling, impulse control and other practical skills make everyday life easier.

Punishment may occasionally sit within that system.

It should never *be* the system.

## What fair punishment looks like

The exact consequence depends on the dog, the behaviour and the situation.

There isn’t one correction that is appropriate for every dog.

But the principles should remain consistent.

### The dog understands the rule

You can’t fairly hold a dog accountable for information they don’t have.

### Timing is clear

The consequence needs to be connected clearly to the behaviour so the dog understands exactly what caused it.

This is one reason I use a clear **“No” marker**.

When properly taught, “No” creates a contingency between the dog’s behaviour and the consequence that follows:

**Behaviour → “No” → consequence**

The marker identifies the exact behaviour that produced the consequence, rather than leaving the dog to guess why something happened.

Over time, “No” itself becomes meaningful information:

**“That behaviour was the wrong choice. Don’t do that again.”**

Good timing matters because punishment is only useful if the dog can understand what behaviour needs to change.

### The consequence is proportionate

The objective isn’t to overwhelm the dog.

It’s to change behaviour.

More intensity isn’t automatically better training.

### Emotion stays out of it

Frustration, anger and revenge have no place in dog training.

If you’re angry, you’re far more likely to make poor decisions.

### The dog has another option

Good training doesn’t simply say:

**“Don’t do that.”**

It also teaches:

**“Do this instead.”**

### The dog remains capable of learning

If the dog is shutting down, panicking or becoming more confused, something has gone wrong.

## Reinforcement and punishment aren’t enemies

Dog training discussions online often frame the issue as though trainers have to choose:

**rewards OR consequences.**

I don’t see it that way.

Dogs learn from outcomes.

Behaviours that produce worthwhile outcomes tend to increase.

Behaviours that consistently produce outcomes the dog wants to avoid tend to decrease.

My job is to use those principles intelligently and fairly.

That means I might reward a dog heavily for choosing to disengage from another dog.

I might use tug to make recall incredibly valuable.

I might give a dog freedom to sniff after walking nicely.

I might remove access to something because the dog behaved inappropriately.

And in some situations, I may use a physical correction when a trained dog knowingly ignores an established boundary.

Context matters.

The dog matters.

The behaviour matters.

## Clear boundaries can create more freedom

This sounds contradictory, but it’s one of the biggest reasons I teach boundaries.

A dog with no reliable recall often ends up permanently attached to a lead.

A dog that can’t control themselves around visitors gets locked away when people come over.

A dog that can’t settle doesn’t get taken to cafés or family gatherings.

A dog that constantly drags its owner around often gets walked less.

More freedom requires more responsibility.

When a dog understands both reinforcement and boundaries, their world can actually become bigger.

They can explore because they come back.

They can participate in family life because they understand how to behave around people.

They can enjoy more freedom because the owner trusts them.

That’s ultimately what I’m interested in.

## The question shouldn’t be “Do you use punishment?”

A better set of questions is:

**Does the dog understand what’s expected?**

**Is the training fair?**

**Is the dog being reinforced for good choices?**

**Are their physical and behavioural needs being met?**

**Are consequences proportionate and understandable?**

**Is the training producing a more confident, capable dog?**

Those questions tell me far more about the quality of a trainer than whether somebody belongs to a particular training camp.

I don’t believe every dog needs the same tools.

I don’t believe every unwanted behaviour needs punishment.

And I certainly don’t believe punishment fixes a poor lifestyle, inadequate teaching or a damaged relationship.

But I also don’t believe pretending consequences don’t exist makes dog training kinder.

Dogs benefit from knowing how to succeed.

Sometimes that means hearing:

**“Yes. That’s exactly right.”**

And sometimes it means hearing:

**“No. Don’t do that again.”**

Good training should be able to communicate both.

---

**Canine Confidence provides practical, in-home dog training across North Brisbane, with a focus on clearer communication, stronger relationships, lifestyle and fulfilment, and training suited to the individual dog and family.**`,
        imageUrl: "/attached_assets/is-punishment-bad-in-dog-training.webp",
        readTime: "8 min read",
        publishedAt: new Date("2026-08-25"),
        tags: ["punishment", "reinforcement", "boundaries", "communication", "dog training"],
        slug: "is-punishment-bad-in-dog-training"      },
      {
        title: "Why Your Dog Barks at the Fence in Brisbane",
        metaTitle: "Why Your Dog Barks at the Fence in Brisbane | Canine Confidence",
        excerpt: "If your dog barks at the fence or window when people walk past, here is why it keeps getting worse, and what to do about it in Brisbane.",
        content: `# Why Your Dog Barks at the Fence in Brisbane

Fence barking gets worse because the dog keeps practising it.

## Why does it keep getting louder?
On Brisbane's Northside, people and dogs walk past houses all day. Your dog sees them, barks, and they keep moving. From the dog's point of view, the barking worked. The person left.

Do that ten times in an afternoon and you have a practised habit. Do it all week and the neighbours know the sound of it.

Yelling from inside does not stop it. You have just added more noise to something the dog already finds exciting. Some dogs think you are joining in.

The same thing happens at a front window. Different spot. Same habit.

## What is the dog actually getting out of it?
They get a result. Something appears, they bark, it goes away. That is enough to keep it going.

A lot of the dogs I see also do not have enough to do. Real play. Time to sniff and explore. A way to settle in the house. If that is missing, the fence becomes the afternoon's work.

And if they can stand at the line with a clear view, they will. You cannot change a habit you keep letting them repeat.

This is not the same as a dog who loses it on lead out in the street. That is a different problem. Fence barking happens at home. Deal with it at home.

## What should you do instead of yelling?
Stop the extra practise first. If you are not out there to work it, they should not have a clear view of the footpath. Covering the view is not the whole answer. It just stops another ten reps while you are busy.

When you are there, call them off the fence before they are fully wound up. The moment they come is the bit that matters. A short burst of play. Food away from the boundary. Then they can be a dog somewhere else in the yard.

Do not walk out to the fence to tell them off. You have just arrived at the most interesting part of the yard as the world walked past. That pays the barking.

If they already understand a marker, use it. A clean interrupt, then a job they know. Do not stand at the fence with them and watch the street. That makes you part of it.

A proper game earlier in the day still helps. Another tight-lead lap of the block usually does not. I wrote about that in [Tired Isn't the Same as Fulfilled](https://www.canineconfidence.com.au/blog/tired-isnt-the-same-as-fulfilled)

## When is it more than the fence?
If they will not come away, or they start following people down the street with their barking, or they go off at the gate when guests arrive, the fence is only where you are seeing it. There is more going on.

That is what an [Initial Canine Success Assessment](https://www.canineconfidence.com.au/behaviour-obedience) is for. I come to your home, look at the setup, and you leave with a plan. Sometimes [walking and adventure](https://www.canineconfidence.com.au/walking-adventure) work is part of that. It depends on the dog.

If this is happening at your place in Aspley, Carseldine or Bridgeman Downs, have a look at [dog training in Aspley](https://www.canineconfidence.com.au/dog-training-aspley). Fence and visitor barking is one of the most common calls I get from that area.

If this is taking over the afternoon at your place on the Northside, start with a free [phone consult](https://www.canineconfidence.com.au/contact). I just need to hear what it looks like so I know whether I can help.
`,
        imageUrl: "/attached_assets/why-your-dog-barks-at-the-fence-brisbane.webp",
        readTime: "5 min read",
        publishedAt: new Date("2026-09-01"),
        tags: ["barking", "behaviour", "Brisbane", "fence", "dog training"],
        slug: "why-your-dog-barks-at-the-fence-brisbane"
      },
      {
        title: "Why Your Dog's Sit Works at Home and Fails Outside",
        metaTitle: "Why Your Dog's Sit Works at Home and Fails Outside | Canine Confidence",
        excerpt: "Your dog sits at home then ignores you outside. Here's why, and how to fix it in North Brisbane.",
        content: `# Why Your Dog's Sit Works at Home and Fails Outside

Your dog sits well at home. Out on the footpath, the same command takes three asks or does not happen at all.

That is one of the most common things I hear on the Northside, and it is almost never a dog choosing to ignore you. Home is quiet, familiar and predictable. Outside has noise, smells, people and bikes. Your dog has only ever practised the easy version of the command, so the easy version is the only one they have.

## Home and outside are different places

Dogs do not generalise the way we do. To your dog, a sit in the lounge room and a sit at the school gate are two separate pieces of information until you deliberately connect them.

Most owners train where it is convenient, which means the lounge, the kitchen or the quiet backyard. The dog answers every time, so it feels finished. Then they try it on the front path, near the park, or when someone knocks at the door, and it falls apart. That is usually where the word "stubborn" gets used, and it takes the owner further from the fix rather than closer to it.

A sit that only works in your lounge room is a trick. A sit that works on a footpath with a bike going past is a skill, and the gap between them is training you have not done yet.

## What usually goes wrong

Hearing "sit" a hundred times in the kitchen builds nothing outside. Change the environment, add the lead, put movement nearby, and the picture your dog learned no longer matches what is in front of them.

The second problem is repeating yourself. When the dog does not respond, most owners say it again, louder. That teaches the dog that the first ask carries no weight, and within a few weeks you have a dog that waits for the third one.

The third thing that undoes people is where they choose to test it. The first outdoor attempt is usually the park, the school pickup, or a footpath at the busiest hour of the day, because that is where the owner actually wants the command to work. Your dog gets thrown at the hardest version first, fails, and both of you learn that the command does not hold up outside.

## How to rebuild it outside

Keep the command exactly the same. Change where you use it and how hard it is.

Start on a quiet front path. Use a food lure for a handful of clean reps to show your dog what you want in this new place, then take the food away and ask again. The lure is there to teach the movement, not to buy the behaviour, so fade it as soon as they are offering the position on their own.

When your dog does not respond, do not repeat yourself. Mark it with "wrong", reset, and make the next rep easier. Step closer. Move further from whatever is pulling their attention. Put the lure back for two or three reps. Then build again from there.

Once the no-food version holds up, start adding difficulty one piece at a time. There are only three things you can make harder:

- **Distance.** How far you are from your dog when you ask.
- **Duration.** How long they hold the position before you release them.
- **Distraction.** What else is happening around them.

Change one and keep the other two easy. If it comes apart, you have almost certainly asked for two at once.

## A simple test this week

Take one command your dog does well indoors and work it on the front path before the walk, not after. Before the walk your dog still has something worth working for, and the walk becomes the payment. Afterwards they are tired, sniffed out and finished listening to you.

Write down the three places the command currently fails. Start with the easiest of the three and train there until it is boring. Then move one step harder.

The rough progression looks like front path, driveway, quiet footpath, the park from a distance, then closer in. If you cannot get a clean response on a quiet front path, that command is not ready for a busy park.

Keep sessions short and finish while it is still working. Two clean minutes beats ten minutes of grinding it into the ground.

## When to get help

If every outdoor ask turns into an argument, or your dog works beautifully at home no matter how carefully you step things up outside, that is what I sort in person.

A free 15-minute phone call is enough for me to hear what is going on. From there, an Initial Canine Success Assessment at your place lets me watch both versions of your dog, the indoor one and the outdoor one, and leave you with a plan built around your street and your week.

If you're in Sandgate, Shorncliffe or Brighton, the [Bayside Adventure Walk and Training](https://www.canineconfidence.com.au/dog-training-sandgate) takes this exact process onto the foreshore, with real bikes, dogs and crowds instead of a quiet front path.

The home sit is a good start. Everything useful happens after it.`,
        imageUrl: "/attached_assets/lounge-sit-vs-footpath-brisbane.webp",
        readTime: "4 min read",
        publishedAt: new Date("2026-09-07"),
        tags: ["obedience", "generalisation", "distractions", "dog training", "North Brisbane"],
        slug: "lounge-sit-vs-footpath-brisbane"
      },
      {
        title: "Why Your Dog Is Calm in the Lounge and Chaos at the Front Door",
        metaTitle: "Why Your Dog Is Calm in the Lounge and Chaos at the Front Door | Canine Confidence",
        excerpt: "Front door jumping is one of the most common problems in Northside Brisbane homes. Here's why the doorway is the hardest place for a dog to hold a greeting.",
        content: `# Why Your Dog Is Calm in the Lounge and Chaos at the Front Door

Your dog is settled in the lounge. Someone knocks, and the calm version disappears.

That's a pattern I see in Northside homes constantly, and it's usually treated as a behaviour problem when it's closer to a picture problem. The doorway is the single hardest version of a greeting you can ask a dog to perform, and for most owners it's also the only version they've ever practised.

## Why is the front door so hard for dogs?

A knock is a very reliable predictor. It means people are coming, the room is about to fill with movement, and attention is about to arrive at the dog's eye level.

The space itself works against you. Doorways are tight, there's a threshold to cross, the handler is usually half-turned away managing the door, and the guest is leaning in with hands out. Add the arrival energy that most people bring to a front door and you have a dog operating well above the arousal level it can think at.

## Isn't it just excitement?

Calling it excitement describes how the dog feels, and it stops there.

The more useful question is what the jumping has earned over time. Dogs repeat what works, and jumping at the door has almost always worked. Hands come down, voices go up, guests make eye contact and laugh, and the dog gets exactly what it wanted within about two seconds of committing to the behaviour. Nobody in that hallway intends to reward it, but the dog isn't reading intentions.

## Why doesn't the lounge room calm carry over?

Because dogs don't generalise the way people assume they do.

A dog that holds a settle on the mat at 7pm with the family watching TV has learnt that behaviour in one room, at one arousal level, with one set of people, and no competing motivation. The front door changes every one of those variables at once. What looks like the same request to you is a completely different picture to the dog.

This is also why the fix isn't a single command. It's a matter of building the same greeting across a lot of small variations until the doorway version is just one more picture the dog already knows.

## What actually needs to change?

Two things usually, and most owners only ever address one of them.

The first is teaching the dog what to do instead. Four paws on the floor, or a position held back from the door, gives the dog something to be right about. That work belongs well away from the door, at a level the dog can actually succeed at, long before a guest is involved.

The second is clarity about what isn't acceptable. When a dog is fully committed to a guest, a polite request often gets ignored, and repeating it just teaches the dog that the request is optional. The dog needs a clear, fair message that jumping on people ends the interaction, delivered consistently by every person who walks through that door.

Getting the balance of those two right is where most home attempts come unstuck. Too much of the first and the dog has options it never uses under pressure. Too much of the second and you've suppressed the jumping without ever giving the dog a better answer.

## When is it worth getting help with door greetings?

If every arrival turns into a fight, if you're holding the collar or shutting the dog away to get through a visit, or if the dog only settles when nobody comes over, that's worth sorting properly rather than patching.

A free 15-minute phone call is enough for me to hear what's happening at your door and tell you whether it's a quick fix or something deeper. From there, an Initial Canine Success Assessment at your place lets me watch the real arrival, see how your household and your dog interact in that moment, and leave you with a plan built for your house.

If this sounds like your place in Chermside, Kedron or Stafford Heights, my [Chermside dog training](https://www.canineconfidence.com.au/dog-training-chermside) sessions are built around exactly this kind of threshold and doorway work.

The lounge room greeting is genuinely useful work. The doorway is simply the last picture you teach, and the one that proves the rest of it holds.`,
        imageUrl: "/attached_assets/dog-jumping-front-door-brisbane.webp",
        readTime: "4 min read",
        publishedAt: new Date("2026-09-14"),
        tags: ["front door", "jumping", "greetings", "North Brisbane", "behaviour"],
        slug: "dog-jumping-front-door-brisbane"
      },
      {
        title: "Your Dog Only Listens When You Have Food. Here's How to Fix It",
        metaTitle: "Dog Only Listens With Food? Here's How to Fix It | Canine Confidence",
        excerpt: "Your dog sits for a treat but ignores you without one. Here's why food becomes part of the cue, and the seven-step order I use to fix it.",
        content: `# Your Dog Only Listens When You Have Food. Here's How to Fix It

Your dog sits when the treat is already between your fingers. Put the food away and ask again, and you get a blank stare, a sniff of your pocket, or a walk-off toward the fridge.

It feels like they're holding out for payment. Usually they're answering a different signal than the one you think you gave.

## Why does the food become part of the command?

Early teaching often starts with food in the hand. That's fine. You guide the dog into the behaviour, mark it, and pay.

The trouble starts when the food is the most consistent thing in the picture. The word comes and goes. Sometimes it's said, sometimes it isn't, sometimes it's said halfway through the movement. The food hand is there every time. So that's what the dog learns to follow.

Then you ask with an empty hand. The one signal they relied on has gone. The dog isn't being rude. They're waiting for the cue they actually learned.

## What usually goes wrong

Owners keep food in the asking hand forever, because it works. Or they drop the food overnight and expect the word to carry it, when the word was never the signal.

Neither finishes the job. The fix is to make the word the one thing that stays the same from the first rep to the last, and change everything else around it, one step at a time.

## How to teach it in order

This is the order I use for every new behaviour. The word goes in early and never changes. The food, the hand and the reward change around it.

**1. Lure.** Food in hand. Guide the dog into the behaviour. Mark YES. Reward. Move on once they follow the lure smoothly and confidently. Don't stay on the lure longer than you need to.

**2. Add the verbal.** Say the word, pause about a second, then lure. Mark and reward. The pause matters. The word has to come before the hand moves, not with it. Move on when they respond cleanly and consistently to the word followed by the lure.

**3. Empty hand.** Word, pause, then the same movement with no food in the hand. Mark YES, then reward from the other hand or your pouch. The lure has now become a hand signal, and the word hasn't changed.

**4. Shrink the hand signal.** Make the gesture smaller over several sessions while the word stays exactly the same. Move on as soon as they start moving on the word before your hand moves.

**5. Verbal only.** Say the word, then wait two to three seconds. If nothing happens, give a small hand signal to help, or use WRONG and reset. If it fails repeatedly, go back a step.

**6. Variable reinforcement.** When verbal-only is reliable in a familiar place, pay only the best responses. On unpaid reps, give the cue for another strong, well-known behaviour instead of a reward. Mix up the order, and always finish with a paid YES. Never say YES without paying.

**7. Proof it.** Raise distance, duration or distraction one at a time, or change location. At each new level, go back to paying every rep, then thin out again. The behaviour isn't trained until it holds in real life.

## What to practise this week

Pick one command that falls apart without food in the hand. Sit is the usual one.

Start at the earliest step that isn't clean. Don't jump to the word alone because it should work by now. If they don't respond to the word alone, go back to a small hand signal after the word, or the full signal for a few clean reps, then try again.

## When is it worth getting help?

If you can't get past an early step, or every empty-hand ask turns into a negotiation, that's what I sort in person across North Brisbane.

A free phone consult is enough for me to hear where it breaks. From there, we start with an Initial Canine Success Assessment, then train together.

Food is a useful teaching tool. It's a poor permanent stand-in for the command.`,
        imageUrl: "/attached_assets/dog-only-listens-with-food-brisbane.webp",
        readTime: "4 min read",
        publishedAt: new Date("2026-09-21"),
        tags: ["obedience", "food lures", "verbal cues", "dog training", "North Brisbane"],
        slug: "dog-only-listens-with-food-brisbane"
      },
      {
        title: "How to Teach Your Dog to Let Go (and Listen When Excited)",
        metaTitle: "How to Teach Your Dog to Let Go (and Listen When Excited) | Canine Confidence",
        author: "Tristan",
        excerpt: "Teach your dog to let go and listen when excited by training through play. A North Brisbane dog trainer explains the method step by step.",
        content: `# How to Teach Your Dog to Let Go (and Listen When Excited)

A lot of Northside owners tell me the same thing. At home, their dog will let go of a toy if they wait long enough or offer a treat. On the footpath, the dog grabs a chicken bone, clamps down and won't let go.

The same goes for sit, down and recall. They work in the kitchen. They fall apart the moment the dog gets excited.

Both problems have the same fix. Teach the commands through play, then use play to practise them when your dog is excited.

## Why does play work so well for teaching commands?

Play works because a toy is involved. Your dog wants it, so they're motivated. They're already focused on you and the game, so they're engaged. And nothing much is at stake. If they get it wrong, you just try again.

That's the best setting for a dog to learn. Compare it to trying to teach a command when your dog has just grabbed something off the ground, or spotted another dog across the road. They're too worked up to learn anything new.

I teach "ta" (let go) and all my other obedience commands this way. Sit, down, recall, everything starts in play.

## How does the game work as the reward?

When your dog lets go on "ta", I mark it and start the game again straight away. Getting the game back is the reward.

Your dog quickly learns that letting go is how the fun keeps going. That changes everything. Letting go stops feeling like losing the toy, and starts feeling like the way to get more play.

The same goes for other commands. A sit or a down in the middle of a game is followed by more game. Your dog learns that listening to you is part of the fun.

## Why should you build up to high-energy play?

Once your dog knows the basics in calm, easy play, I start building their excitement. Faster games, harder tugging, more movement.

This is the part most owners never do, and it's the part that matters most on walks.

A walk can get your dog very excited. A dog on the other side of a fence, a ball rolling past, a bone on the footpath. If your dog has only ever practised "ta" or "sit" while calm, those commands won't hold up when they're that worked up.

High-energy play lets you practise at that level of excitement, or even higher, at home where you're in control. If your dog can let go and sit in the middle of an intense game of tug, they can do it when they're calm. And they're much better prepared when a hard situation comes up on a walk.

## Why do some dogs lock on and refuse to let go?

A dog that clamps down on a ball or bone is usually excited, really wants the item, and has learnt that holding on works. If a hard clamp has led to a chase, a tug of war or a lot of attention, the dog has been rewarded for holding on.

Play lets you change that without a fight on every walk. Your dog learns that letting go brings the game back, so there's no reason to hold on.

This often helps with frustration on the lead too. A dog that can't think when it wants something is the same dog that struggles when it wants to reach another dog. Practising commands in high-energy play teaches your dog to think and listen while excited.

## How do you get it working on real walks?

Keep the command exactly the same everywhere. If it's "ta" in the game, it's "ta" on the footpath.

Then build it up in steps:

1. **One favourite toy at home.** Calm play until "ta" is clean every time.
2. **Different toys at home.** Tug, ball, soft toy, rope. This teaches your dog that "ta" means let go of whatever's in your mouth, not just one toy.
3. **Higher-energy play at home.** Build the excitement up while keeping the commands clean.
4. **The same games at the park.** New place, same toys, same commands.
5. **Real walks.** Only once your dog is ready.

Keep sessions short. Two good minutes of play are worth more than ten messy minutes at a busy park.

If your dog gets it wrong, you've moved too far too fast. Go back to the last step where they got it right, play a few good rounds, and try the next step again later in the week.

## When should you get help?

It's worth getting help if your dog still won't let go without a wrestle, if play always ends in mouthing or chaos, or if your dog's frustration on the lead is getting worse.

It starts with a free 15-minute phone call. You tell me where things are going wrong. If I can help, we book an [Initial Canine Success Assessment](https://www.canineconfidence.com.au/behaviour-obedience) at your place and start with play at home. When your dog is ready, we take it out onto your walks.

Teach it in play, practise it when your dog is excited, and it'll hold up when it counts.`,
        imageUrl: "/attached_assets/teach-dog-let-go-play-brisbane.webp",
        readTime: "4 min read",
        publishedAt: new Date("2026-09-28"),
        tags: ["play", "let go", "obedience", "dog training", "North Brisbane"],
        slug: "teach-dog-let-go-play-brisbane"
      },
      {
        title: "Why Your Dog Pulls on the Lead (and How I Fix It)",
        metaTitle: "Why Your Dog Pulls on the Lead (and How I Fix It) | Canine Confidence",
        author: "Tristan",
        excerpt: "Your dog pulls because pulling works. Here's the simple rule I teach North Brisbane owners to get a loose lead back, starting on your own street.",
        content: `# Why Your Dog Pulls on the Lead (and How I Fix It)

Your dog pulls on the lead because pulling works.

He leans into the collar, you follow, and he gets to the next smell, the next dog or the chicken bone on the footpath. That's a reward, and he's had hundreds of them. So he keeps doing it.

Pulling is one of the most common things I get called out for around North Brisbane. Most owners have already tried something: a new harness, yanking him back, or giving up and letting him drag them to the park. None of it sticks, because none of it changes what pulling gets him.

## Why doesn't holding him back work?

When a dog pulls, the natural thing is to hold the lead tight and pull back. I get it. You don't want to get dragged across the road.

The trouble is that a tight lead for the whole walk becomes normal for him. He leans into it, you lean back, and you both get very good at it. Dogs tend to push into pressure, so the harder you hold, the harder he pulls.

By the time you need the lead to mean something, like when a dog is coming the other way, it's already tight, so it isn't telling him anything.

## What is the rule for a loose lead?

There are only two reasons the lead should ever be tight. Either you're communicating something to him, or he's doing the wrong thing.

When he's doing the wrong thing, stand still or turn and walk the other way. The second he eases off, looks back at you or comes back toward you, say YES, give him a reward, then keep walking.

A loose lead means go. He wants to get down the street, and now the only way to get there is on a loose lead.

Mark YES for the odd look back at you as well, and reward that check-in. Keep your attention on him while you walk. If you aren't watching him, why would he watch you? Otherwise you're just dead weight on the end of the lead.

If he's locked on to something, like a cat under a car or a dog across the road, don't stand there waiting him out. Turn and walk the other way. Get some distance, let him settle, and try again.

## Where should I start teaching loose lead walking?

Start where he can get it right. Don't begin on the way to the dog park on a Saturday morning, because that's the hardest walk of his week.

Start on your own street when it's quiet, or the driveway or backyard if you need to. Five or ten minutes is plenty. You might only make it to the neighbour's letterbox the first time, and that's fine.

Once he's getting it there, add a little more: a slightly busier street, then a longer walk. Change one thing at a time. If he starts falling apart, you've gone too far too quickly, so go back a step.

## How do I stay consistent?

This is where most people come unstuck. If a tight lead means stop on Monday, but on Tuesday you're running late and let him drag you to the car, he learns that pulling works sometimes. Sometimes is enough to keep him trying.

Some days you won't be able to stick to the rule. You've got the kids, the pram, or you're just flat out. On those days, put him in a harness and let that be the walk where pulling doesn't matter. When the flat collar goes on, it's strictly no pulling. That way your off days don't undo the work you've done on the collar.

If it's all too much, skip the walk and play with your dog instead.

## What should I expect in the first few walks?

The first few walks feel slow. You'll stop a lot, and some owners tell me they barely got past the front gate. That's normal, and it's a good sign. He's working out that the old way doesn't work anymore.

Most dogs start checking in on their own once they figure out the rule. Then the walks get longer, and you start enjoying them again.

## When should I get help with a dog that pulls?

If your dog is big and strong, reacts to other dogs, or the pulling has been going on for years, it's worth having someone watch you walk him. Small changes in timing make a big difference, and they're hard to see when you're the one holding the lead.

Sometimes rewarding alone won't get through to a dog. In that case he may need to learn a NO, which tells him to stop what he's doing right now and carries a consequence if he doesn't. That's best taught by a professional, so don't guess at it on your own.

I start every new client with a free 15-minute phone call. If it's a fit, I book an Initial Canine Success Assessment and work with you on the streets you actually walk.`,
        imageUrl: "/attached_assets/why-dog-pulls-on-lead-brisbane.webp",
        readTime: "4 min read",
        publishedAt: new Date("2026-10-05"),
        tags: ["loose lead walking", "lead pulling", "dog training", "North Brisbane"],
        slug: "why-dog-pulls-on-lead-brisbane"
      },
      {
        title: "Why Your Dog Won't Come When You Call (and How I Fix It)",
        metaTitle: "Why Your Dog Won't Come When You Call (and How I Fix It) | Canine Confidence",
        author: "Tristan",
        excerpt: "Most recall breaks because \"come\" has started to mean the fun's over. Here's how I rebuild it with North Brisbane owners, starting at home.",
        content: `# Why Your Dog Won't Come When You Call (and How I Fix It)

Most dogs that won't come when they're called have learnt that coming back is a bad deal.

That sounds harsh, but think about the last few times you called your dog. If it was to leave the park, to come in from the yard so you could head to work, or to get a bath, then "come" has started to mean the good stuff is over. Dogs are very good at noticing that, and they respond the way any of us would. They slow down, they pretend they didn't hear, or they do one more lap of the oval first.

## Why "come" stops working

Recall comes up with a lot of the owners I work with around North Brisbane, and it usually broke in small ways that nobody noticed at the time.

He gets called in from the backyard and the back door shuts behind him. He gets called away from a sniff on the footpath and nothing happens when he arrives. He gets called while he's chasing a bird, ignores it, and gets to keep chasing. Each one of those teaches him something about the word, and none of it is what you meant.

## Stop calling him for the bad stuff

The first thing I get owners to do is take the bad stuff out of the word.

If you need him for something he won't enjoy, like a bath, a nail trim, a tablet or being shut inside, walk over and get him. Pop the lead on or take his collar gently and bring him with you. It feels like more effort for a few weeks, but every time you do it you're protecting the word you'll need at the beach.

The same goes for telling him off. If he's dug up the garden and you call him over to growl at him, you've just taught him that coming to you was the mistake.

## Make it worth coming back

When he turns and starts heading your way, say YES while he's still on the way back. He's already coming, and the YES helps him finish the movement all the way in to you, which is also how I get a lot of dogs started with recall. When he arrives, give him the best reward you can, not a single treat handed over. A few pieces of something he goes nuts for, a proper game of tug or a throw of his ball if that's what he loves, so getting to you feels like a win.

Then release him straight back to what he was doing, and do it often. Call him off the sniff, pay him well, and let him go back to it. Most people skip this part, yet it's what changes his mind about the word, because coming to you stops costing him the fun.

## Say it once

If you call "come, come, come, COME" across the yard, he learns that the first three don't matter. Say it once, in a normal voice, and give him a second to answer.

If you're not sure he's going to come, don't call yet. Go and get him, or move closer, or wait until he's not locked on to something. You want him hearing that word mostly when he's going to get it right.

## Build it up slowly

Start in the house, where there's not much competing with you. Call him from one room to the next, say YES as he heads your way, make a fuss with a good reward, and let him go back to what he was doing. Then the backyard. Then the front yard. Then a quiet park on a long lead, so that if he doesn't come you can guide him in instead of chasing him.

Only add one hard thing at a time. A dog that comes every time in the backyard can still fall apart the first time there's a pelican on the footpath at the beach. That just means you've moved too fast, so go back a step and build it again.

## When to get help

If your dog has a strong chase drive, bolts out the front gate, or has never come back reliably, it's worth having someone watch you work on it. Timing matters a lot with recall, and it's hard to see your own timing when you're the one calling.

Sometimes rewarding alone won't be enough to call him off something he really wants, like a cat or a dog across the oval. That's the point where you need a clear way to tell him no, and that's best taught in person by a professional rather than guessed at.

I start every new client with a free 15-minute phone call. If it's a fit, we book an Initial Canine Success Assessment and work on his recall in the places you actually go.`,
        imageUrl: "/attached_assets/dog-wont-come-when-called-brisbane.webp",
        readTime: "4 min read",
        publishedAt: new Date("2026-10-13"),
        tags: ["recall", "come when called", "dog training", "North Brisbane"],
        slug: "dog-wont-come-when-called-brisbane"
      },
      {
        title: "Why Does My Dog Eat Everything on Walks?",
        metaTitle: "Why Does My Dog Eat Everything on Walks? | Canine Confidence Brisbane",
        author: "Tristan",
        excerpt: "Your dog eats rubbish on walks because grabbing pays off. Here's how I help North Brisbane owners use ah-ah and ta so walks feel normal again.",
        content: `# Why Does My Dog Eat Everything on Walks?

If your dog eats everything he finds on a walk, the most likely reason is that grabbing things has worked for him plenty of times before.

Picture an ordinary walk around the block. There's a chicken bone near the shops, some chips the kids dropped on the nature strip, half a sandwich in the gutter and a tennis ball under someone's hedge. He sniffs, he snatches, and if he gets to keep it or swallow it, he's just been rewarded. Most dogs who scavenge have had dozens of those little wins, so they keep doing it and they get quicker at it each time.

It's worth remembering that dogs are opportunistic scavengers. Grabbing food on a walk is just him being a dog, and until he stops having success with it and you've told him it's not appropriate, he really has no way of knowing it isn't allowed.

It's one of the more common walk problems I get called about around North Brisbane, whether that's Boondall, Taigum, Bracken Ridge, Aspley or Sandgate. Our footpaths have no shortage of interesting rubbish, and a lot of owners are just worn out from prising things out of their dog's mouth three houses from home.

## Why grabbing keeps paying off

Dogs repeat whatever works for them. If diving on a chip packet gets him the chips, he'll dive again next time, and if hanging onto a bone means he gets a good chew while you try to talk him out of it, he'll hang on again too. Telling him off once he's already swallowed it doesn't take that win away.

Some owners think he must be hungry, or that it's pure instinct and there's nothing you can do. Instinct is why he notices the smell, but snatching and eating is a habit, and it usually gets stronger every time a grab works. A dog who's just had breakfast will still dive on a takeaway bag if that's always paid off, so feeding him more won't fix it.

## Stop the free wins first

If he's getting the bone on most walks, he's practising grabbing, and trying to teach him to walk past things while he keeps winning is hard going for both of you.

Keep the lead a bit shorter when you're passing the spots you know are bad, and if there's a street that always has chicken bones on it, walk a different way for a while. This isn't giving up on training. It just stops him getting more practice at the very thing you're trying to change.

## Start at home with small steps

I'd never start on a busy footpath with a chicken carcass already in his mouth, because that's about the hardest test you could give him. Any behaviour is easier to build when you break it into small steps and practise each one at home until it's strong, and only then take it somewhere harder.

I use two words for this. Ah-ah, which means stop, you're not getting any closer to that, is for the moment he starts heading towards something, and ta, which means let go, is for when he's already got something in his mouth.

In most cases I teach ah-ah with food. Put a piece of food on the floor, and when he goes for it, say ah-ah and stop him getting any closer with the lead, your hand or your foot. The moment he looks away from it or backs off, say YES and reward him. Keep the sessions short and practise it around the house until he's turning away from the food without much fuss.

Ta I teach with his balls, tugs and toys, because play is one of the best ways I know to get a dog letting go happily, starting with the toys he's not that fussed about and building up in small steps to the ones he loves. I've covered how to teach ta step by step in an earlier blog, so rather than half explain it here, have a read of [How to Teach Your Dog to Let Go (and Listen When Excited)](https://www.canineconfidence.com.au/blog/teach-dog-let-go-play-brisbane). If he gets it wrong, keep the rules exactly the same and give him more goes at it, because that's how it gets strong. A handful of good repetitions in the lounge room will do more for you than a string of failures down at Sandgate on a Saturday morning.

## Using play to check he's ready

His favourite toys are my test for whether he's ready to take it outside. Once he'll stop and let go with his favourite toys as soon as you ask, he's ready for it out on walks. If he won't give up his favourite tug at home yet, he isn't going to give up a bone on the footpath either, so keep working on it at home for a bit longer.

## Taking it out onto real walks

When he's handling his favourite toys at home, take the same practice out to the backyard or the driveway, then onto quiet walks around your own block, and only after that to the busier spots like the local shops. Change one thing at a time. If he gets it wrong when it's the real thing, he just needs more practice and more places to practise in, and the most important part is sticking to the same rules every time, so ah-ah and ta always mean exactly the same thing, whether you're in the driveway or down by the shops.

On those quiet walks you're using it for real. When he heads for a chicken bone or a chip packet, say ah-ah and stop him getting closer, then say YES and reward him when he looks away or walks past. If he's already picked something up, that's when you use ta.

There'll be walks where you can't keep on top of it, maybe because you've got the kids or the pram with you or you're running late. On those days keep the walk short and managed, so it doesn't turn into another scavenging session that tells him grabbing still works sometimes. Getting the occasional win is enough to keep most dogs trying.

## When to get some help

If he's already swallowed something that could hurt him, please ring your vet first, because training can't help with that.

If he's been grabbing things for years, if he locks his jaw and won't let go, or if every walk has become a battle over what's in his mouth, it's worth having someone watch the two of you on the streets you actually walk. The timing and small details are really hard to spot when you're the one holding the lead.

If he blows you off on ah-ah or won't let go on ta, then yes, a NO needs to be taught, and if you need help with that, give me a call.

Every new client starts with a free 15-minute phone call where you tell me what's going on and I'll tell you honestly whether I can help. If it's a good fit, I'll book an Initial Canine Success Assessment and work with you on the walks that are giving you the most trouble.`,
        imageUrl: "/attached_assets/why-does-my-dog-eat-everything-on-walks-brisbane.webp",
        readTime: "5 min read",
        publishedAt: new Date("2026-10-20"),
        tags: ["scavenging", "eating rubbish on walks", "dog training", "North Brisbane"],
        slug: "why-does-my-dog-eat-everything-on-walks-brisbane"
      },
      {
        title: "Is Your Dog Scared of Storms? How I Get Brisbane Dogs Ready",
        metaTitle: "Is Your Dog Scared of Storms? How I Get Brisbane Dogs Ready | Canine Confidence",
        author: "Tristan",
        excerpt: "Storm season is here. How I help North Brisbane dogs cope with thunder: a calm spot, calm comfort, chews, thunder shirts and knowing when to see the vet.",
        content: `# Is Your Dog Scared of Storms? How I Get Brisbane Dogs Ready

If you've lived in Brisbane for a summer or two, you'll know how quickly a storm can build in the afternoon, and if you've got a dog who's scared of them, you probably know the signs before you even hear the first rumble. He starts pacing, panting and following you from room to room, and by the time the thunder arrives he's squeezed behind the toilet or scratching at the back door.

I get asked about this a lot as the weather warms up, whether it's an owner in Boondall whose dog won't come out from under the bed or someone in Bracken Ridge who comes home to a chewed-up door frame. So I want to be honest about what helps, what usually doesn't, and when it's time to bring your vet into it.

## Why storm fears are so hard to fix

I'll start with the hard part. Storm phobias are very hard to fix, and anyone who tells you otherwise is overpromising. Most of what I do with storm-scared dogs is about management and comfort, helping him get through each storm as calmly as possible, rather than making the fear disappear.

The reason it's so tricky is that a storm is a lot more than a loud noise. Before it even arrives, the air pressure drops, there's static electricity building up, the wind changes and the smell of the rain comes through. Dogs pick up on all of it, often well before you notice anything, which is why some dogs start getting worried while the sky still looks fine to you.

## What about desensitising him to storm sounds?

Getting a dog used to storm sounds is usually called desensitising and counter-conditioning, which in plain words means letting him hear the sound at a level he can cope with while you pair it with something he loves, so the sound slowly starts to mean good things are coming. It takes a lot more than just putting a thunder track on and hoping for the best.

The way I do it is to start the recording so quietly that he barely notices it, and every time it plays he gets a food reward, so the sound and the food always go together. Only when he's staying relaxed at that level do I turn it up a little, and I build it up in small steps over days and weeks rather than rushing it. If at any point he starts to look worried, like he stops eating, starts panting or gets up to leave, I turn it back down to where he was comfortable and spend more time there before trying again.

It's worth a try, and for some dogs it takes the edge off, but I'll be honest that it often doesn't fully work for storms. A speaker can copy the sound, but it can't copy the static, the smell of the rain or the change in pressure, so a dog who's relaxed with the recording can still fall apart when the real thing rolls in.

That's why I put most of the effort into getting ready ahead of time.

## Get ready before the first storm

The best time to start is on a calm, sunny day, well before storm season really kicks in. Here's what I set up with owners.

### A calm place

Most dogs already have a spot they head for when the weather turns, so if yours always ends up in the shower, the laundry or under your bed, that's usually the best place to build his calm place. Ideally it's inside and away from windows and glass doors, where the storm will be quietest. Put his bed there, and you can drape a blanket over part of it so it feels tucked away and a bit darker.

### Crate training ahead of time

If he isn't crate trained yet, getting him used to a crate before storm season is well worth it. Done slowly on calm days, with his meals, chews and quiet rest in there, the crate becomes his own quiet comfort space, somewhere he chooses to go when things feel too much. It isn't a quick fix to reach for in the middle of a storm, though, so it's something to start well before the weather turns. Cover it with a blanket and set it up where he already likes to hide, and you've got the best of both.

### Make it a good place on normal days

Let him spend quiet time there when nothing's happening, with a chew or his dinner, so it's somewhere he already likes and chooses to go. Teaching him to [switch off and settle](https://www.canineconfidence.com.au/blog/the-four-windows-switch-off) on ordinary days makes this much easier when the weather turns. If the only time he goes there is when he's terrified, it won't feel like much of a safe place.

### Chews

Chewing and licking help a lot of dogs settle, so have a few good long-lasting chews or a food-stuffed toy ready to go for storm days. Keep a couple aside just for storms so they're extra special.

### Blocking out the sound

Close the curtains or blinds to cut down the flashes, shut the doors between him and the noisiest side of the house, and put the telly, the radio or some steady music on to soften the thunder. It won't block everything, but every bit helps.

### A thunder shirt

These snug-fitting wraps are known to help a lot of dogs feel calmer, and they're worth having in the cupboard. Get him used to wearing it on calm days first, with treats and something nice happening, so the shirt doesn't become a sign that a storm's coming.

## When a storm is on the way

Keep an eye on the forecast and the radar, and when a storm looks likely, get him inside and settled early, before the first rumble. Bring him into his calm place, give him a chew, pop the thunder shirt on, shut the curtains and get the background noise going.

Then stay calm yourself. You've probably heard that you shouldn't comfort a scared dog because it'll make him worse, but calm comfort doesn't reward fear. What can make it worse is a worried fuss, where you're hovering, talking in an anxious voice and jumping at every crack of thunder. Sit near him, keep your voice low and steady, give him a slow pat if he wants it, and carry on with your evening as normally as you can.

Make sure he can't get out, too. Scared dogs can dig, jump or squeeze through gaps they'd never normally try, so check that the gates are shut, the doors are closed and his tag and microchip details are up to date before the storm season gets going. If you're out during the day, it's worth thinking about where he'll be if an afternoon storm hits while nobody's home.

## When to see your vet

Some dogs are so frightened that management at home isn't enough. If your dog is hurting himself, trying to dig or chew his way through doors, can't settle for hours after the storm has passed, or is getting worse each time, please talk to your vet. Calming medication and sprays can help some dogs, but that's something your vet needs to advise you on, because they'll know what suits your dog and his health.

I work alongside that advice rather than instead of it, so if your vet suggests something, the setup above still helps.

## Getting help in North Brisbane

Whether you're in [Aspley](https://www.canineconfidence.com.au/dog-training-aspley), down near [Sandgate](https://www.canineconfidence.com.au/dog-training-sandgate) or anywhere else on the north side, I can come to you and help you set up a storm plan that suits your house and your dog, as part of my [behaviour training](https://www.canineconfidence.com.au/behaviour-obedience). I won't promise you he'll never be scared of storms again, but I can help you make each one a lot easier on both of you.

Every new client starts with a [free 15-minute phone call](https://www.canineconfidence.com.au/contact) where you tell me what's going on and I'll tell you honestly whether I can help. If it's a good fit, [I'll book an Initial Canine Success Assessment](https://canineconfidence.simplybook.net/v2/#book/service/16/count/1/) and I'll work through it with you at your place.`,
        imageUrl: "/attached_assets/dog-scared-of-storms-brisbane-hero.webp",
        readTime: "6 min read",
        publishedAt: new Date("2026-10-27"),
        tags: ["fear", "storms", "calm", "North Brisbane"],
        slug: "dog-scared-of-storms-brisbane"
      },
      {
        title: "How to Teach Your Dog to Settle at Home",
        metaTitle: "How to Teach Your Dog to Settle at Home | Canine Confidence Brisbane",
        author: "Tristan",
        excerpt: "Dog won't settle at night? Here's how I teach North Brisbane dogs to switch off on the lead at home, so calm becomes inevitable rather than something you wait for.",
        content: `# How to Teach Your Dog to Settle at Home

If your dog paces around the house every evening, follows you from the couch to the kitchen and back, or keeps bringing you his ball while you're trying to watch something, you've probably been told he just needs more exercise. Some dogs do need more to do in their day, and I've written about why [a tired dog isn't always a fulfilled dog](https://www.canineconfidence.com.au/blog/tired-isnt-the-same-as-fulfilled), but plenty of the dogs I see have already had a good walk and a play and they still can't settle, because nobody has shown them how.

Settling is something you teach, the same as sit or down. A dog who can lie down and stay there while the house carries on around him is a lot easier to live with, and he copes much better when visitors come over, which helps a lot if [jumping at the front door](https://www.canineconfidence.com.au/blog/dog-jumping-front-door-brisbane) is a problem at your place too.

I've written before about the four states I see in a dog's day and why the settle is the one most owners skip, in [The Four Windows: Why Your Dog Needs to Know How to Switch Off](https://www.canineconfidence.com.au/blog/the-four-windows-switch-off).

## Why some dogs never seem to switch off

Most dogs who can't settle have learned that being busy gets them things. Nudging your hand gets a pat, dropping a toy in your lap eventually gets a throw, and following you to the kitchen sometimes ends with a bit of cheese off the chopping board. It's easy to fall into, because a pat to keep him quiet seems harmless at the time, but every one of those little wins teaches him that pestering is worth the effort.

Waiting for him to wear himself out doesn't teach him much either. He'll flop down eventually, but that's because he's run out of steam, and the next night he'll go through the whole routine again. Handing him something every time he lies down has its own problem: it builds anticipation, and a dog who's waiting for the next bit of something is the opposite of a dog who's switched off.

What helps is making the settle inevitable, so wandering, jumping up and pestering simply stop working.

## How I teach it on the lead

I put the dog on a lead, sit down (usually on the couch) and stand on the lead at a length where he can stand or lie down comfortably. Any other movement, like wandering off, jumping up or trying to pester, hits the end of the lead. I don't say anything and I don't give him feedback. I let the lead do the talking.

The first sessions can take a while. Most dogs settle within about 10 minutes, but I've had one take 100, so only start when you've got the time to wait it out. They try the things that used to work, hit the end of the lead, and eventually lie down because that's what's available. Each time you do it they get quicker, which is why it becomes inevitable.

The one rule you can't skip is that protesting never ends with him getting free. If he whines, barks or pulls and you let him go, he learns that protesting works and the next session takes longer. Be ready to wait it out for as long as it takes.

I don't call it "settle" at the start. I add that name only once the dog is predictably starting to settle on his own. Until then the lead is doing the teaching, not a cue word.

I don't finish until he's been fully relaxed for a few minutes. Then I just stand up and walk away, and the dog can get up too if he likes. The lead stays on for a few more minutes before I unclip it. If the lead comes off the moment the session ends, unclipping becomes the signal that it's over, and the dog gets excited every time a lead comes off in everyday life. I don't use a release word while I'm teaching this. Later on, if you want a normal release to freedom, you can add one, like saying free. I've written more about how releases work in my post on [release markers](https://www.canineconfidence.com.au/blog/release-markers-and-wrong).

## A mat or bed is useful, but not required

You can do this on a mat or a bed if you want to, and that also teaches him that spot is a good place to switch off. Practising without a mat or bed is just as useful, because then the settle works anywhere. I like doing both, so the dog learns the state and, separately, learns that a particular spot in the house is a good place for it.

If you do use a mat or bed, put it somewhere he can still see what's going on, like the corner of the lounge room. In a Brisbane summer, put it somewhere cool, out of the afternoon sun and away from the window that heats up, because a hot dog will keep getting up to find a cooler patch of floor.

## Building it up at home

Once he's starting to lie down sooner in a quiet room, start adding the normal noise of your house, one thing at a time. Have the TV on, then someone walking past, then dinner on the table, then the kids playing nearby. Practise it most evenings, and in different rooms too, until lying down and staying there becomes the default when the lead is on the floor under your foot.

## Taking it outside the house

When he's solid inside, try the same setup on the back patio, then the front yard or the driveway, where there's more to look at. After that try somewhere quiet away from home, like a park bench when there's hardly anyone around, and later a busier spot, like a café down at Sandgate on a weekend morning with people and other dogs going past. Change one thing at a time so he has a fair chance of getting it right in each new place. If you're down that way, this is the kind of real-world work I do with [dog training in Sandgate](https://www.canineconfidence.com.au/dog-training-sandgate) and around the bayside.

## When he gets it wrong

He will get up or try to wander at the wrong moment sometimes, especially the first few times you take it somewhere new. The lead handles that the same way it did at home. If he gets it wrong when it's the real thing, he just needs more practice and more places to practise in, and the most important part is sticking to the same setup every time, so the rule is the same in the lounge room, on the patio and at the café.

It also helps a lot if everyone at home is on the same page. If one person lets him jump on the couch every time he nudges, or slips him a bit of dinner when he hovers, he's getting mixed messages, and the rule that wins is usually whichever one paid off most recently.

## When to get some help

If he's panicking or frantic on the lead, or it isn't easing after a few sessions, if he still can't settle after a full and busy day, or if the restlessness at night comes with other things like chewing the house or reacting to every noise outside, it's worth having someone take a proper look. The small details are hard to spot when you're the one living with it every day.

Every new client starts with a free 15-minute phone call, where you tell me what's going on and I'll tell you honestly whether I can help. If it's a good fit, I'll book an Initial Canine Success Assessment and work with you on settling at your place, as part of my [behaviour and obedience training](https://www.canineconfidence.com.au/behaviour-obedience). You can see how my [training programs](https://www.canineconfidence.com.au/packages) work before we talk. I come to you if you're within about 15km of Boondall, which takes in places like [Chermside](https://www.canineconfidence.com.au/dog-training-chermside) and [Aspley](https://www.canineconfidence.com.au/dog-training-aspley), and if you're further out I can coach you virtually.`,
        imageUrl: "/attached_assets/settle-at-home-brisbane-hero.webp",
        readTime: "7 min read",
        publishedAt: new Date("2026-11-09"),
        tags: ["settle", "calm", "home", "North Brisbane"],
        slug: "how-to-teach-your-dog-to-settle-brisbane"
      },
      {
        title: "How do I get my dog ready for Christmas visitors in Brisbane?",
        metaTitle: "How do I get my dog ready for Christmas visitors in Brisbane? | Canine Confidence Brisbane",
        author: "Tristan",
        excerpt: "Visitors coming for Christmas lunch? Brisbane dog trainer Tristan explains how to stop jumping, food stealing and over-excitement so your dog stays calm with a full house.",
        content: `# How do I get my dog ready for Christmas visitors in Brisbane?

Christmas lunch is one of the busiest days of the year for a lot of Brisbane dogs. The house fills up, there's food on every table, kids are running around and half the guests are people your dog barely knows.

For a calm dog that's no problem. For a dog that already jumps on visitors, steals food or gets wound up easily, it can turn the day into a long afternoon of chasing, yelling and apologising to Grandma.

The good news is you have a few weeks to get ahead of it. Here's how I help families on Brisbane's Northside get their dogs ready for a full house.

## Why does my dog go wild when visitors arrive?

Most dogs that lose the plot around visitors aren't being naughty. They're excited, unsure of the rules, and nobody has shown them a better way to behave when the house gets busy.

A few things usually sit underneath it:

- **No clear communication.** If your dog doesn't understand your markers and commands at home on a quiet day, they won't understand them with ten people in the lounge room.
- **Inconsistent rules.** One guest lets them jump, another pushes them off, and someone else feeds them ham under the table. The dog learns that anything goes.
- **Too much energy, not enough outlet.** A dog that hasn't had a walk or a training session before guests arrive is running on a full tank.
- **No off switch.** Plenty of dogs have never learned how to settle when things are exciting, so they just keep going until they're exhausted or in trouble.

## How do I stop my dog jumping on guests at the door?

The front door is where most Christmas chaos starts. If your dog greets every guest by launching at them, the whole day starts on the wrong foot.

The simplest tool I give families is a short lead left on the dog while guests are around. It means you can calmly guide your dog away from the door or off a guest without grabbing collars or chasing them around the house.

Be consistent every time someone walks in, and ask your guests to ignore your dog until it's calm. Once the greetings are done, that's the moment to put your dog into a settle (more on that below).

I've written a full guide on this one: [How to stop your dog jumping at the front door](https://www.canineconfidence.com.au/blog/dog-jumping-front-door-brisbane).

## How do I stop my dog stealing food at Christmas lunch?

A table covered in ham, prawns and pavlova is a lot to ask of most dogs. The aim is to make sure your dog knows the rules and that you can follow through on them.

- **Set the rule early.** Decide now whether your dog is allowed near the table at meal times, and practise it every meal between now and Christmas.
- **Use your markers.** A clear marker for "wrong" or "no" tells your dog the moment they've made a bad choice, and a clear "yes" tells them when they've got it right.
- **Follow through every time.** If your dog sticks its nose on the table and nothing happens, it's learned that trying is worth it.
- **Brief your guests.** Ask everyone not to feed the dog from the table. One person slipping scraps undoes weeks of work.

If you can't supervise properly, that's fine. Pop your dog in its crate or another room with something to chew while everyone eats.

## How do I get my dog to settle with a full house?

A dog that can switch off is the biggest difference between a stressful Christmas and an easy one. Most owners are great at getting their dog excited and much less practised at helping them calm down. I teach this with a settle, and I've written a full guide on it here: [How to teach your dog to settle](https://www.canineconfidence.com.au/blog/how-to-teach-your-dog-to-settle-brisbane). Here's the short version.

- **Start at home when it's quiet.** Put your dog on a lead and stand on it, with enough slack to sit or lie down but not enough to wander off.
- **Stay quiet and wait it out.** No talking, patting or treats. Don't step off the lead while your dog is resisting, however long it takes.
- **Wait for real calm.** The first calm is often fake. You're looking for a second, genuine calm that lasts at least five minutes.
- **Only say "settle" once it's really settling.** As your dog relaxes, give it a little more freedom. If it winds back up, take that freedom away and start again.
- **Bring it into busier moments.** Once your dog can do this reliably at home, it's the tool you use when the guests have arrived and the excitement builds.

It also helps to give your dog its outlet first. A good walk and a short training session on Christmas morning takes the edge off before anyone arrives, and a tired, fulfilled dog settles far more easily.

## How do I keep my dog and visiting kids safe together?

Kids and dogs at Christmas need an adult keeping an eye on them the whole time. Excited kids running, squealing and hugging can push even a friendly dog past its limit.

- **Supervise or separate.** If you can't watch the dog and the kids together, keep them apart. There's no in-between.
- **Set rules for the kids too.** No hugging, no chasing, no feeding from plates, and leave the dog alone when it's resting.
- **Know your dog's signals.** Lip licking, turning away, freezing or stiffening are a dog asking for space. Give it to them early.
- **Give your dog a safe spot.** A crate or quiet room where kids aren't allowed means your dog always has somewhere to go.

If your dog has ever growled, snapped or shown aggression towards people or kids, don't wait for Christmas to deal with it. Get help before the day.

## What Christmas foods and heat risks should I watch for?

A lot of Christmas food is dangerous for dogs, which is another good reason to keep them off the table.

- **Cooked bones** from ham, turkey or chicken can splinter.
- **Fatty scraps** like ham fat and crackling can upset a dog's stomach or cause pancreatitis.
- **Chocolate, grapes, raisins and sultanas** are toxic. Watch the Christmas pudding, fruit cake and mince pies.
- **Onion and garlic** turn up in stuffing and gravy and are harmful to dogs.
- **Macadamia nuts** and anything sweetened with xylitol are also on the list.

Brisbane at Christmas is hot, so keep fresh water out all day, give your dog a cool shady spot away from the crowd, and walk them early in the morning. If you think your dog has eaten something it shouldn't, call your vet straight away.

## When should I start training before Christmas?

Now. A few weeks is enough to make a real difference, but only if the practice starts well before the day. Trying to teach new rules with a house full of guests rarely works.

Every dog is different, so I start with an Initial Canine Success Assessment to get to know your dog and work out what's driving the chaos. From there, $140 coaching sessions give you a clear plan for greetings at the door, manners around food, a reliable settle and keeping your dog relaxed while the house is full.

If you're on Brisbane's Northside and want a calmer dog for Christmas lunch, [book your assessment here](https://canineconfidence.simplybook.net/v2/#book/service/16/count/1/).

Tristan
`,
        imageUrl: "/attached_assets/christmas-visitors-brisbane-hero.webp",
        readTime: "6 min read",
        publishedAt: new Date("2026-11-23"),
        tags: ["Christmas", "visitors", "manners", "North Brisbane"],
        slug: "dog-christmas-visitors-brisbane"
      },
      {
        title: "How to get your puppy comfortable with handling before the vet needs to",
        metaTitle: "How to get your puppy comfortable with handling before the vet needs to | Canine Confidence Brisbane",
        author: "Tristan",
        excerpt: "How I teach puppies to accept paws, ears, mouth and nail trims calmly, so vet, groomer and nail-trim days in Brisbane are no big deal.",
        content: `# How to get your puppy comfortable with handling before the vet needs to

Every dog is going to be touched in ways they don't love at some point. Nail trims, vet checks, grooming, a toddler grabbing a handful of fur, someone catching their collar in a hurry. None of that is unusual. What decides how it goes is whether your dog learnt, while they were young, that being handled is no big deal.

That's what handling practice is for. It isn't just about getting your puppy to put up with it. It's about teaching them to stay calm and trust your hands, so that when the vet lifts an ear or the groomer picks up a paw, it's something they've done many times before.

It's one of the sections in the puppy raising guide I give owners in my [Confident Start puppy program](https://www.canineconfidence.com.au/puppy), and this is how I teach it.

## Start before you need it

The best time to start is now. Before the vet needs to look in their ears, and before their nails get long enough to click on the tiles. Your puppy's social learning window closes fast, and comfort with touch is best built before about 16 weeks. Don't wait until there's a problem.

Done early and done properly, handling practice prevents a lot of problems later: fighting during nail trims, struggling during grooming, resisting health checks, and startling or snapping when someone touches them unexpectedly.

## The one rule that makes it work

**Let go when your puppy is calm, not while they're wriggling.**

This is where most people go wrong, and it's completely understandable. Your puppy squirms, you feel bad, you let go. But from the puppy's side, the lesson is clear: fighting it makes it stop. Next time they'll fight sooner and harder.

So keep the touch gentle and short, and wait. Release the moment they stop pulling and go still, even if it's only for a second. That way calm is what ends it, not struggling.

If you've worked through [teaching your dog to settle at home](https://www.canineconfidence.com.au/blog/how-to-teach-your-dog-to-settle-brisbane), it's the same idea. Protesting never gets them out of it.

## Where to touch

Work through these over time, one or two areas a day:

- Front and back paws, one at a time
- Ears: outside, inside and a gentle lift
- Tail: a light hold and slow movement
- Mouth: lift the lips and gently touch the gums
- The collar and neck area
- Legs, belly and chest

## How I teach it, step by step

1. **Stay calm and neutral.** No silly voices and no fuss. Calmly touch, then move on. The less of a big deal you make it, the less of a big deal it is to them.
2. **Start with a brief touch, then release.** One or two seconds is enough at first. Let go as if it's nothing, but only once your puppy is calm.
3. **Build up the time slowly.** As your puppy relaxes, hold a little longer. Then add gentle movement, like bending a leg, lifting a lip or a few strokes with a soft brush.
4. **Add the things the vet and groomer will do.** Once that's easy, gently touch around the eyes, add mild pressure like a vet would, and bring in a soft brush, a nail file and a toothbrush. Then practise a mock vet exam: stand still, hold a paw, look in the ears.
5. **Keep sessions short.** Two or three minutes a day is ideal. Pick one or two body parts and rotate through the rest over the week. Always finish while your puppy is calm, not while they're fussing.

A good time is after a toilet break and a short play, when they've had a chance to burn off a bit of energy but aren't overtired. A quiet evening on the lounge room floor works well too.

## Take it to new places, one step at a time

A puppy who is fine having their paws touched on your lounge room floor hasn't necessarily learnt that it's fine everywhere. So once it's easy at home, change one thing at a time:

1. Different rooms in the house, then lifted onto a table or bench, the way a vet or groomer will do it.
2. The back yard or the driveway.
3. A quick paw or ear check on a quiet walk, on the footpath or a park bench.
4. Somewhere busier, like a cafe or the foreshore in Sandgate, once the quiet spots are easy.
5. Other people: family first, then a friend, then someone new, if your puppy is ready.

If it falls apart in a new place, that's normal. Go back to shorter, lighter touches there, and build it up again with the same rules as at home. Don't jump straight to busy places because it's going well in the lounge room.

## Praise first, food when it's needed

For most puppies I build this with calm praise and affection, not a stream of treats. The aim is for being touched to feel normal, not to become a food game.

Food comes in when a puppy already has a clear worry about being touched, for example if they pull their paw away every time, or start avoiding your hand. Then I use counter-conditioning: the touch reliably predicts something good. I start with a touch they can easily cope with, pair it with food, and only move closer to the worrying area or hold for longer once they're relaxed at the current step. That happens over days and weeks, not one session.

## Watch for signs you're going too fast

Lip licking, freezing, a tucked tail, wide eyes or turning away all mean you're asking for too much. That's not failure. Take a step back, make it easier, and come back to it later with less pressure. Your puppy should finish each session calm.

## Who does the handling

Handling practice is a job for adults. With kids in the house, it's the opposite rule: no grabbing paws, ears, tails or collars, no hugging, and no climbing on the dog. Gentle strokes only, and let the dog come to them. Your puppy needs to know you'll step in for them, and that trust is part of what makes them comfortable being handled in the first place.

## If your dog is already worried about being touched

If your dog is older and already struggles with nail trims, ears or the vet, the same principles apply, but it's a more careful job, and pushing through usually makes it worse. If that sounds like your dog, have a look at my [behaviour and obedience training](https://www.canineconfidence.com.au/behaviour-obedience) and get in touch before the next vet visit rather than after it.

## Where this fits

Handling is one part of raising a puppy who can cope with the world. It works alongside calm exposure to new places and people (I wrote about [why puppy socialisation isn't about meeting more dogs](https://www.canineconfidence.com.au/blog/puppy-socialisation-not-about-meeting-more-dogs)) and plenty of rest, because an overtired puppy finds everything harder (more on that in [tired isn't the same as fulfilled](https://www.canineconfidence.com.au/blog/tired-isnt-the-same-as-fulfilled)).

If you've got a new puppy and want help getting these foundations in place at home, I come to you across North Brisbane, including [Aspley](https://www.canineconfidence.com.au/dog-training-aspley), [Chermside](https://www.canineconfidence.com.au/dog-training-chermside) and [Sandgate](https://www.canineconfidence.com.au/dog-training-sandgate). Have a look at [The Confident Start Program](https://www.canineconfidence.com.au/puppy), or [book a free 15-minute phone call](https://www.canineconfidence.com.au/contact) and I'll talk it through with you.

Tristan
`,
        imageUrl: "/attached_assets/puppy-handling-brisbane-hero.webp",
        readTime: "6 min read",
        publishedAt: new Date("2026-11-30"),
        tags: [],
        slug: "puppy-handling-vet-groomer-brisbane"
      },
      {
        title: "Walking your dog in a Brisbane summer: hot footpaths, heat and what to do instead",
        metaTitle: "Walking your dog in a Brisbane summer: hot footpaths, heat and what to do instead | Canine Confidence Brisbane",
        author: "Tristan",
        excerpt: "Hot footpaths, humid afternoons and a dog who still needs an outlet. How I handle summer walks in North Brisbane, and what to do on the days it's too hot.",
        content: `# Walking your dog in a Brisbane summer: hot footpaths, heat and what to do instead

December in Brisbane means sticky mornings, afternoon storms and footpaths you could fry an egg on by lunchtime. Your dog still needs an outlet through all of it. The trick is changing when and how you give it to him, so summer doesn't turn into weeks of a bored dog bouncing off the walls.

### The 7-second footpath test

Before you head out, put the back of your hand flat on the footpath and hold it there for seven seconds. If you can't keep it there comfortably, it's too hot for your dog's paws.

Bitumen, concrete and pavers soak up heat all day and hang onto it well after the sun goes down. A walk that feels fine to you in thongs can still be rough on bare pads, so do the test even on evenings that feel cool.

### When to walk

Through summer I walk early, before the sun has had a chance to heat everything up, or late once the ground has had time to cool. I avoid the middle of the day altogether.

Stick to grass and shade where you can. A loop of a shady park is a lot kinder than a lap of the shops on hot concrete. Carry water for both of you, and on the really hot days, shorten the walk. Let him sniff more and cover less ground. A slow sniffy walk still does him a lot of good.

### Know the warning signs

Dogs cool themselves mostly by panting, and in Brisbane humidity that doesn't work as well as it should. Flat-faced breeds, older dogs, overweight dogs and thick-coated dogs struggle the most.

If he's panting hard, slowing down, lagging behind or looking for shade, that's your cue to head home. The one I watch for most is the tongue. If it's really fat and hanging out the side of his mouth, that's the point to finish the exercise. He doesn't need a vet for that, but if you keep going past it, that's when things start to go wrong.

Heavy panting that won't settle, thick drool, very red gums, wobbliness or vomiting are signs of heat stress. Get him somewhere cool, wet him down with cool (not icy) water and call your vet straight away.

### What to do on the days it's too hot to walk

A walk is only one way to meet a dog's needs. I've written before about why [a tired dog isn't the same as a fulfilled dog](https://www.canineconfidence.com.au/blog/tired-isnt-the-same-as-fulfilled). Hot days are a good chance to work on the second one.

**Sniffing work.** Scatter part of his dinner on the grass in a shady spot, or hide a few treats around the lounge room and let him find them. Ten minutes of using his nose wears him out more than you'd expect.

**Short training sessions.** A few minutes on sits, downs, place or something new. Learning is hard work for a dog's brain, and it's a good use of time inside with the fan on. There's more on this in my post on [fulfilling your dog's mind](https://www.canineconfidence.com.au/blog/lifestyle-fulfilling-your-dogs-mind).

**Play.** A quick game of tug inside is one of my favourite hot-day outlets, and [letting your dog win at tug](https://www.canineconfidence.com.au/blog/why-you-should-let-your-dog-win-at-tug) is part of what makes it work. Build a few sits and a "ta" into the game while you're at it. If he struggles to let go, start with my guide to [teaching your dog to let go during play](https://www.canineconfidence.com.au/blog/teach-dog-let-go-play-brisbane).

**Then switch off.** This is the bit people skip. Once he's done some sniffing, thinking and playing, give him a chance to settle and rest. A dog who can switch off copes with a run of hot days far better than one who's waiting all day for the walk that isn't coming. If he can't settle yet, my post on [how to teach your dog to settle](https://www.canineconfidence.com.au/blog/how-to-teach-your-dog-to-settle-brisbane) walks you through it.

### Summer doesn't have to mean going backwards

A lot of the behaviour I see pop up in summer, like barking, chewing and zoomies around the house, comes from a dog whose needs aren't being met because the usual walk dropped off. Swap some of it for nose work, training and play, keep the walks for the cooler ends of the day, and most dogs get through summer just fine.

If you'd like a hand putting together a summer routine that suits your dog, I offer [walk and train sessions](https://www.canineconfidence.com.au/walking-adventure) as well as [behaviour and obedience coaching](https://www.canineconfidence.com.au/behaviour-obedience) at your place. I work with dogs right across the north side, including [Sandgate](https://www.canineconfidence.com.au/dog-training-sandgate), [Chermside](https://www.canineconfidence.com.au/dog-training-chermside) and [Aspley](https://www.canineconfidence.com.au/dog-training-aspley). It starts with a free 15-minute phone call, and if it's a good fit, an Initial Canine Success Assessment at your place.

Tristan
`,
        imageUrl: "/attached_assets/summer-walk-brisbane-hero.webp",
        readTime: "4 min read",
        publishedAt: new Date("2026-12-08"),
        tags: [],
        slug: "dog-hot-weather-walks-brisbane"
      },
      {
        title: "Teaching your dog to wait at the kerb before you cross",
        metaTitle: "Teaching your dog to wait at the kerb before you cross | Canine Confidence Brisbane",
        author: "Tristan",
        excerpt: "Does your dog pull you off the kerb into the road? How I teach the kerb wait, from a doorway at home to the driveway, quiet streets and busy spots.",
        content: `# Teaching your dog to wait at the kerb before you cross

If your dog pulls you straight off the kerb and into the road, you're not the only one. A lot of walks around North Brisbane have a moment where the lead goes tight at the edge of the footpath and the dog is already halfway across before you've looked for traffic. Most of the time nobody has shown him the edge of the footpath is a place to stop. Every crossing so far has been a rush to the other side, so that's what he expects.

Waiting at the kerb is a small habit, but a useful one. It keeps him out of the road and gives him a clear job at every crossing.

### Why he rushes the kerb

Dogs repeat what works. If pulling forward at the kerb gets him across the road to the next smell, the next dog or the park, the pull gets stronger each time. The crossing itself is rewarding, so he learns to push for it.

A dog who has never been asked to stop at an edge has no reason to. He just hasn't been taught where the walk pauses and who decides when it starts again.

### Start at home, at a doorway

I don't start at a real road. I start with a doorway inside the house, because it's the easiest version of the same idea: an edge he wants to go through, and a moment where he waits for you.

1. Put the lead on and walk to a door with him beside you. Stop just before it and open the door.
2. If he goes to push through, say uh-uh and close the door in front of him. The door does the blocking, so he can't get any further.
3. Open it again. When he's waiting still with the door open, say ok.
4. Then go through together and carry on.

Keep each session to a few minutes and finish while he's still keen. Any position is fine, sitting, standing or lying down. What counts is that he stops at the edge and waits still until you say ok. After that, practise any time the chance arrives, every door, gate and kerb.

Once the lounge room doorway is easy, move to the back door, then the front door, then the front gate. If he struggles at a new spot, go back to the last one that was easy and spend a few more sessions there before trying again.

### The end of the driveway

The end of the driveway, where it meets the footpath, is the step between home and the street. Walk down the driveway on the lead and stop at the edge. There's no door to block him here, so the lead does that job. If he pushes forward, say uh-uh and follow it with lead pressure so he stops. Once he's stopped and engaged with you, say ok and walk on.

It's familiar, and there are usually no cars right there.

### Quiet streets first

When the driveway is easy, take it onto a quiet street around your own block, at a time of day when there's little traffic. Stop at the edge of the footpath before each crossing and say wait. If he keeps going, the lead pressure follows straight away to stop him. Once he's stopped and still, say ok and step off together.

Every time you say uh-uh or wait, the lead backs it up, so the word always means stop. Once he's stopped, let the lead go slack again. A dog still leaning into the lead isn't really waiting, so give him a moment to settle before you say ok.

Once he's stopping reliably with nothing going on, add a car going past while you wait, then a person walking by. Change one thing at a time. If he gets it wrong on a real walk, the answer is more practice in more places and the same rules every time, so that stopping at the edge always means the same thing whether you're at home or out on the street.

In December, walk early in the morning or in the evening. If he's panting with a fat tongue hanging out the side of his mouth, finish the session. My guide to [walking your dog in a Brisbane summer](https://www.canineconfidence.com.au/blog/dog-hot-weather-walks-brisbane) has more on the heat.

### Busier places last

Busier crossings come last. Somewhere like the streets near the Sandgate shops, with more cars, people and dogs about, is a much harder test than your own block, so I'd save it until the quiet streets are easy. If he finds a busy spot too much, go back to a quieter street for a few walks and build up again.

The same idea helps at the start of the walk. My post on [why your dog ignores you on walks](https://www.canineconfidence.com.au/blog/why-your-dog-ignores-you-on-walks) covers the small routine I use at the front door before you leave, and it pairs well with the kerb wait. If your dog pulls the whole way round, my guide on [why your dog pulls on the lead](https://www.canineconfidence.com.au/blog/why-dog-pulls-on-lead-brisbane) explains why pulling works for him and how I get a loose lead back.

### If he ignores uh-uh

If he blows straight past uh-uh at the doorway or the kerb, he may need a NO taught properly, and that's something I can help with. Check that the door or the lead is actually stopping him every time, because the follow-through is what makes the word mean something.

### Getting help in North Brisbane

If you'd like a hand with the kerb, the lead or anything else on your walks, I offer [behaviour and obedience coaching](https://www.canineconfidence.com.au/behaviour-obedience) at your place across the north side, including [Sandgate](https://www.canineconfidence.com.au/dog-training-sandgate), [Northgate](https://www.canineconfidence.com.au/dog-training-northgate) and [Chermside](https://www.canineconfidence.com.au/dog-training-chermside). If you've got a puppy who's just starting to walk on a lead, [The Confident Start Program](https://www.canineconfidence.com.au/puppy) is where I'd start.

My last sessions for the year are on Thursday 24 December, and I'm taking a break until Monday 11 January, so if you'd like help before then, get in touch this week. It starts with a free 15-minute phone call, and if it's a good fit, an Initial Canine Success Assessment at your place.

Tristan
`,
        imageUrl: "/attached_assets/dog-wait-at-kerb-brisbane-hero.webp",
        readTime: "5 min read",
        publishedAt: new Date("2026-12-15"),
        tags: [],
        slug: "dog-wait-at-kerb-brisbane"
      },
      {
        title: "Your first week with a new puppy: what actually matters",
        metaTitle: "Your first week with a new puppy: what actually matters | Canine Confidence Brisbane",
        author: "Tristan",
        excerpt: "Bringing a new puppy home in Brisbane? Skip the overwhelming outings and focus on sleep, simple daily rhythm, calm handling, and clear habits from day one.",
        content: `# Your first week with a new puppy: what actually matters

The first week with a new puppy is exciting, and it is also the week where most new owners accidentally do too much.

Your puppy has just left his mum, his littermates, and the only place he has ever known. Everything in your house smells new, sounds new, and moves faster than he is used to. Before you worry about fancy commands or taking him everywhere in North Brisbane, a few quiet basics will do far more for him.

## Keep his world small for the first few days

Give your puppy time to settle into your house before you invite half the street over or carry him through every shopping centre.

Set up a quiet sleeping area, such as a crate or playpen in a low-traffic spot, where he can rest without kids or adults constantly waking him up. Young puppies need far more sleep than most people expect. When a puppy gets nippy, wild, and unable to listen, he is usually overtired rather than under-exercised.

Keeping his space manageable also stops him from practising bad habits behind your back. If he cannot roam the whole house unsupervised, he cannot chew power cords or sneak behind the couch to toilet.

## Build a simple daily rhythm

Puppies do best when the day feels predictable. You do not need a rigid timetable down to the minute, just a steady pattern he can rely on.

Take him straight out to his toilet spot every time he wakes up, finishes eating or drinking, or finishes a short burst of play. Stay quiet and boring until he goes, then mark it and let him come back inside. Short, calm stretches of awake time followed by proper naps will keep his brain steady and make toilet training much faster.

## Keep early training simple

You do not need twenty-minute obedience drills with an eight-week-old puppy. What you do want is gentle clarity from day one.

Keep interactions calm, reward the choices you want to see again, and quietly block the ones you do not want before they turn into habits. Start getting him comfortable with basic touch around his paws, ears, collar, and mouth in short, easy moments at home. If you want a step-by-step look at that side of things, I put together a guide on [getting your puppy comfortable with handling for the vet and groomer](https://www.canineconfidence.com.au/blog/puppy-handling-vet-groomer-brisbane).

Build everything in small steps at home first. Once something is easy in the lounge room, you can slowly take it into the yard, the driveway, and later on quiet streets.

## Socialisation does not mean greeting everyone

One of the biggest traps in the first few weeks is thinking socialisation means letting every neighbour, child, and dog crowd your puppy.

Real socialisation is teaching your puppy that the world is normal and safe, and that he can stay calm and neutral around new sights and sounds without having to rush up to everyone. Watching traffic, prams, and other dogs calmly from a comfortable distance teaches him far more than being overwhelmed in a busy park. I cover this in more detail in [why puppy socialisation is not about meeting more dogs](https://www.canineconfidence.com.au/blog/puppy-socialisation-not-about-meeting-more-dogs).

## Watch the Brisbane summer heat

If you have brought a puppy home in December or January, remember that Brisbane heat hits young dogs hard. Keep outdoor time short, stick to shaded grass during the hotter parts of the day, and check the footpath before he walks on it. You can read my practical summer checklist in [walking your dog in a Brisbane summer](https://www.canineconfidence.com.au/blog/dog-hot-weather-walks-brisbane).

As he gets a little older, teaching him how to switch off and relax will also pay off for years to come. You can read how I approach that in [how to teach your dog to settle](https://www.canineconfidence.com.au/blog/how-to-teach-your-dog-to-settle-brisbane).

## Start off on the right foot

Getting the first few weeks right saves months of unlearning later. I work one-on-one with puppy owners across North Brisbane, including [dog training in Chermside](https://www.canineconfidence.com.au/dog-training-chermside), [dog training in Sandgate](https://www.canineconfidence.com.au/dog-training-sandgate), and [dog training in Aspley](https://www.canineconfidence.com.au/dog-training-aspley).

If you want a clear plan tailored to your puppy and your household, take a look at [The Confident Start Program](https://www.canineconfidence.com.au/puppy). You can also [get in touch](https://www.canineconfidence.com.au/contact) to book a free 15-minute phone consult, and if it looks like a good fit I will book in your Initial Canine Success Assessment.
`,
        imageUrl: "/attached_assets/first-week-with-a-new-puppy-brisbane-hero.webp",
        readTime: "4 min read",
        publishedAt: new Date("2026-12-23"),
        tags: [],
        slug: "first-week-with-a-new-puppy-brisbane"
      }
    ];

    blogData.forEach(post => this.createBlogPost(post));

    // Seed testimonials
    // Google reviews, word for word, best and most varied first. Names are
    // shortened to first name and initial.
    const testimonialData: InsertTestimonial[] = [
      { clientName: "Alex C.", dogName: "Lyla", rating: 5, reviewText: "My very stubborn Malamute Lyla and I did the 3 week intensive with Tristan to work on challenging behaviours at home and on walks, and reactivity towards other dogs. He has been so patient (with both of us) and his balanced approach of supportive guidance, praise, positive reinforcement and appropriate correction has helped me feel a lot more confident, and Lyla’s confidence around other dogs and in following instructions has improved a lot too! I didn’t feel judged once, no matter how cheeky she was or how frustrated I got, and he was very calm and kind. Learning how to communicate more effectively with my dog has helped me understand where I’ve been running into problems and how to do things differently moving forward. On top of doing excellent training, it’s great how much genuine positive regard and warmth Tristan has for the dogs he’s working with. Lyla gets so excited for all their sessions and adventures, and she’s a great judge of character. I would strongly recommend, and look forward to continuing to get help from Tristan as we need it.", service: "Training", location: null },
      { clientName: "Sheridan H.", dogName: "Archie", rating: 5, reviewText: "Tristan is a fantastic dog trainer! After two years of frustrating leash pulling with our Brittany Spaniel, Archie, we were at our wits' end.\n\nTristan not only trained Archie, but he educated us on how to guide him. He is wonderfully respectful of each dog's unique breed and helped us set clear, realistic expectations. I'm still amazed that I can now walk Archie with zero pulling and complete confidence.\n\nThank you, Tristan, for giving us back the joy of walking our dog. I can’t recommend him highly enough!", service: "Training", location: null },
      { clientName: "Anna S.", dogName: "Ziggy", rating: 5, reviewText: "We’ve been working with Tristan for our 1yr old Staffy cross Ziggy and it’s made a huge difference from the start. My partner couldn’t believe it when we got sent a video of her walking beautifully at heel on the FIRST walk and train (still a work in progress of course). Even outside of the coaching which has helped us get stronger engagement and clearer communication, the passing tips and recommendations for toys and games to tire her out have been huge wins on their own.\n\nI’d 100% recommend for anyone who wants to work on something with their dog. Especially if you’re like us and have a high energy adolescent dog! On days we need to be in the office, we can book Tristan in for a walk and train instead of sending her to doggy daycare. Even from a 40 minute session, we come home to a fulfilled, mentally stimulated pup, with all the benefits of 1:1 training. And as a clingy dog mum the video updates to see the progress are a huge bonus!", service: "Coaching and walk & train", location: null },
      { clientName: "Patsy P.", dogName: "Bean", rating: 5, reviewText: "From the get go, Tristan has been amazing to work with. Very knowledgeable, relaxed and great at explaining dog behaviour, communication and training approaches. Tristan has taught me how to communicate with Bean by using play. Through play Bean has learnt key words which we've started to transfer to day to day life. Previously Bean would lockjaw on balls or bones he picked up while walking. He now let's go when I ask. We've also been working on reactivity from frustration and making progress after just a few 1 on 1 sessions. The whole process has improved my relationship with Bean. We both enjoy the play activites Tristan has taught us and it's become part of our daily routine.", service: "Training", location: null },
      { clientName: "Gemma", dogName: "Benji", rating: 5, reviewText: "I highly recommend Tristan from Canine Confidence! My dog Benji is quite reactive and I don’t trust many people with him but I have complete peace of mind knowing he’s in such capable hands. He understands dogs on a deep level, and his calm, confident approach is awesome. He’s incredibly reliable and flexible with times, which I really appreciate, and honestly, I think he should be charging more for the skill, knowledge, and care he brings to his work. It’s rare to find someone I can trust completely with my dog, but he’s one of them.", service: "Training", location: null },
      { clientName: "Stephanie D.", dogName: "Molly", rating: 5, reviewText: "Half way through the puppy program with Tristan and were very happy with the results for our staffy pup Molly. Being new dog parents to a very high energy pup, we knew we needed a professional trainer who could give us all the best possible tools to ensure Molly would live a happy, stress and anxiety-free life. Implenting the basics at this age has given us the confidence in this journey and seeing her learn simple commands, looking at us for direction and simply exploring all the new things in the world with ease has been so rewarding. Tristan is flexible to move the sessions outside to the real world if theres an area youre struggling with and is happy to spend more time on certain things if needed. Highly recommend!!", service: "Puppy program", location: null },
      { clientName: "Brodie S.", dogName: "Rae", rating: 5, reviewText: "Tristan has been absolutely wonderful with our dog Rae. He has helped improve her ability to walk calmly on a leash and, just as importantly, taught us how to better understand Rae and her cues, which has made walking her genuinely enjoyable again.\n\nWe’ve also booked Tristan to come while we’re at work to train and walk Rae, and we really appreciate how he keeps us updated with photos and videos throughout each session. It gives us so much peace of mind.\n\nWe truly value Tristan’s knowledge and guidance and have seen huge improvements in Rae’s leash walking and overall obedience in such a short time. Highly recommend him to anyone looking for a knowledgeable, patient, and effective dog trainer.", service: "Training", location: null },
      { clientName: "Rich", dogName: "Buster", rating: 5, reviewText: "We reached out to Tristan for guidance with our 1 year old Staffy/Boxer that we recently re homed from a rescue shelter, and the progress we have made in just a few weeks has been a real game changer!\n\nHis training is progressive, very well structured, and great value for money.\n\nIt's the little things done well that really make the difference. Would definitely recommend Canine Confidence!", service: "Training", location: null },
      { clientName: "Renee B.", dogName: "Dobson", rating: 5, reviewText: "Tristan has been great to work with. We reached out to Canine Confidence for help with Dobson, our Italian Greyhound and his reactivity on walks. Tristan has taken the time to build a good bond with Dobson, and his confidence has improved so much while out and about. We now look forward to going for walks together and we have Tristan to thank for that.", service: "Training", location: null },
      { clientName: "Judith Q.", dogName: "Renegade", rating: 5, reviewText: "I chose Canine Confidence based on the great reviews & one on one training package. A great choice. My puppy Renegade (Cavoodle) & I have been doing weekly puppy training with Tristan owner of Canine Confidence. Renegade absolutely loves Tristan & we are both learning so much. Every week we make progress & learn more. Renegade is very determined boy.. He needs plenty of mental & physical stimulation. We have just done our 1st walking lesson with a harness & lead.. Renegade just loved it & I learnt so much. Tristan’s approach is excellent.He has picked up patterns & behaviours immediately. Tristan is very relaxed & calm when teaching Renegade which is the perfect way for him to grow. His tail is always wagging as he wants to learn. We are now tackling separation training. We will be continuing our training activities straight after our puppy training is completed as I want to have the confidence & skills to ensure Renegade lives a long happy & healthy life. I can’t recommend Canine Confidence enough. We are both learning so much & the one on one training program is a great bonding & positive experience for Renegade & myself.", service: "Puppy program", location: null },
      { clientName: "Amanda C.", dogName: "Murphy", rating: 5, reviewText: "Training our Labrador, Murphy, with Tristan has been one of the best decisions we've made!\n\nTristan is extremely knowledgeable, patient, and explains everything in a way that's easy to understand and put into practice. He takes the time to understand your dog's behaviour and provides practical training techniques that really work.\n\nMurphy has come such a long way thanks to Tristan's guidance, and we've learned so much as owners too. If you're looking for a professional, experienced dog trainer who genuinely cares about helping both you and your dog succeed, Tristan is the one to see.\n\nThank you, Tristan, for all your help with Murphy—we're so grateful!", service: "Training", location: null },
      { clientName: "Alex H.", dogName: "Toby", rating: 5, reviewText: "Tristan from Canine Confidence has been a life changing help for me and my American Staffy, Toby.  Toby was always crazy in our house, jumping on furniture and people. Chewing things and digging holes. Don’t get me started about walks!  Tristan came to our house in Chermside for 5 coaching lessons and taught us so much.  Now we have fun with Toby daily, playing and now walks are more enjoyable.  This change in lifestyle along with knowing how to communicate with him well, has made all the changes we were looking for, plus more.  Thank you Tristan!", service: "Coaching", location: null },
      { clientName: "Michael F.", dogName: "Rocket", rating: 5, reviewText: "Tristan from Canine Confidence was amazing for my dog!! I couldn’t recommend him more.  He came to my home in Aspley  for a few coaching lessons and has really changed how I interact and live with my Cavoodle for the better. I have a much better understanding of what Rocket needs, how to communicate with him and we have so much fun together now. No more frustration around the house and on walks and we have great play sessions together. Thanks Tristan!", service: "Coaching", location: null },
      { clientName: "Donna M.", dogName: "Winnie", rating: 5, reviewText: "Tristan (Canine Confidence) has taught me the delights of play to strengthen my bond with Winnie, my twelve month old Aussie Terrier (yes, the same rambunctious breed as the one in the OfficeWorks adverts!)\n\nTristan’s play-based approach to training Winnie & me focuses on establishing an affectionate, companionable relationship rather than old-school rules of obedience through control. I now have a calm, happy dog and am much more confident (& playful!) in myself.", service: "Training", location: null },
      { clientName: "A. Kenyon", dogName: null, rating: 5, reviewText: "Tristan is a great trainer. He knows his stuff and worked really hard to find a rapport with my stubborn dog. My dog loves Tristan now and looks forward to him coming over, learning new things and hanging out. My dogs anxiety and reactivity have decreased and he is a lot happier.  Thank you Tristan.", service: "Training", location: null },
      { clientName: "Jess G.", dogName: null, rating: 5, reviewText: "Thank you for helping with our six month old Cavoodle! I was overwhelmed with our puppy and young kids. Tristan gave me practical advice and helped me understand his needs much more than puppy school did! Will definitely use again!", service: "Puppy training", location: null },
      { clientName: "Patricia L.", dogName: "Harley", rating: 5, reviewText: "Tristan was fantastic with our boy Harley who would get so excited with people and jump up on them. While this is never ideal, Harley is a health 70kg mastiff/great dane and him jumping up at you for cuddles and licks was downright dangerous at times. Tristan spent time with him and was able to handle him in such a confident way it was a relief and really helpful. Harley is now much better and rarely ever jumps (he has turned to leaning and does still get on my lap on the couch on occasion when allowed....) Would definitely recommend Tristan's services.", service: "Training", location: null },
      { clientName: "Chloe T.", dogName: "Zinny", rating: 5, reviewText: "Tristan was excellent with my staffy, Zinny. Zinny was struggling to walk on the led without pulling my arm out of its socket. I'm now able to walk my dog while drinking a coffee! Thats a win!\n\nThank you Tristen", service: "Training", location: null },
      { clientName: "Sheela Mae G.", dogName: null, rating: 5, reviewText: "Tristan has been amazing to work with! He’s very patient, knowledgeable, and genuinely cares about both the dog and the owner. He took the time to explain everything clearly and gave us practical techniques that we can continue using at home.", service: "Training", location: null },
      { clientName: "Julie H.", dogName: "Winnie", rating: 5, reviewText: "Highly recommend Tristan from Canine Confidence. He is reliable, punctual and his knowledge and passion is obvious. Most importantly Winnie loves her walks and time with Tristan and i love the videos I get of their outings!!", service: "Dog walks", location: null },
      { clientName: "Wolf", dogName: null, rating: 5, reviewText: "I would highly recommend Tristan to train or take care of your pets. He cares for and walks my doggies several times a week so I have peace of mind as a shift worker. He is kind and professional and both dogs and my cat adore him. Thank you Canine Confidence.", service: "Dog walks", location: null },
      { clientName: "Thomas S.", dogName: "Onyx", rating: 5, reviewText: "Tristan has been fantastic in training my puppy on walking and recall. He has great communication and shares updates as he goes along. Onyx loves his walks and training sessions", service: "Training", location: null },
      { clientName: "Nicola L.", dogName: "Bailey", rating: 5, reviewText: "Tristan has done wonders with my 12 month old Cavoodle Bailey. He is calm, patient and knowledgeable and Bailey loves him. I can't thank him enough,  and would recommend him to anyone.", service: "Training", location: null },
      { clientName: "Chloe G.", dogName: null, rating: 5, reviewText: "My dog has come a long way with her response and reaction to other dogs on walks thanks to Tristan’s consistent training program.", service: "Training", location: null },
      { clientName: "Jessica M.", dogName: "Indi", rating: 5, reviewText: "Tristan really helped with our young staffy Indi. He built a good rapport with her quickly making it a pleasant and easy experience for all of us. His love for dogs is obvious and he was very knowledgable and helped us create some really good habits. I would highly recommend his services.", service: "Training", location: null },
      { clientName: "Manpreet K.", dogName: null, rating: 5, reviewText: "My cavoodle is nuts about Tristan! Ever since Tristan has been working with my dog, he's doing so well with his behaviour. Tristan is a wealth of knowledge too, you can tell he loves what he does, he loves sharing his knowledge with you and most importantly, he genuinely cares about our dog.", service: "Training", location: null },
      { clientName: "Deepika J.", dogName: "Simba", rating: 5, reviewText: "Tristan has been amazing with my dog Simba! 🐶 He’s so patient, kind, and always goes above and beyond to make sure Simba learns in a positive way. You can really see how much he cares about the dogs he trains. Highly recommend him for your fur babies — you’ll be in great hands!", service: "Training", location: null },
      { clientName: "Rhonda P.", dogName: "Benny", rating: 5, reviewText: "Extra good. Tristam very professional. My liitle dog Benny adores him and cannot wait until the next session. Good communicator and very aware of the unique individual attributes that all dogs have. Would recommend him again and again", service: "Training", location: null },
      { clientName: "Lillian C.", dogName: null, rating: 5, reviewText: "Tristan explains the training advice really well and takes the time to demonstrate thoroughly. We followed the advice given and there is an improvement in my dog's behaviour. Looking forward to more sessions.", service: "Training", location: null },
      { clientName: "Reece", dogName: null, rating: 5, reviewText: "Tristan has been walking my dog a few times a week and the improvement in her behaviour has been obvious. She comes home settled and happy!!!", service: "Dog walks", location: null },
      { clientName: "Emma C.", dogName: null, rating: 5, reviewText: "Tristan was recommended so we booked him to help us with our puppy. The training really paid off and our puppy loved him. Would highly recommend.", service: "Puppy training", location: null },
      { clientName: "April Grace L.", dogName: null, rating: 5, reviewText: "Just had an amazing one on one assessment from Tristan. He's knowledgable and very informative. We've learned a lot. Thank you!", service: "Assessment", location: null },
      { clientName: "Jeffrey W.", dogName: "Koda", rating: 5, reviewText: "Tristan is reliable, polite, kind and great with Koda. I’d recommend him anytime.", service: "Training", location: null },
      { clientName: "Neil C.", dogName: null, rating: 5, reviewText: "Tristan is an absolute gentleman to deal with and so good at working with dogs. Would highly recommend", service: "Training", location: null },
      { clientName: "Marie O.", dogName: "Rockie", rating: 4, reviewText: "Thanks, Tristan\nRockie loved the training & you saved my sanity.  Marie", service: "Training", location: null },
    ];

    testimonialData.forEach(testimonial => this.createTestimonial(testimonial));
  }

  // Services
  async getServices(): Promise<Service[]> {
    return Array.from(this.services.values());
  }

  async getService(id: number): Promise<Service | undefined> {
    return this.services.get(id);
  }

  async createService(service: InsertService): Promise<Service> {
    const id = this.currentServiceId++;
    const newService: Service = {
      ...service,
      id,
      imageUrl: service.imageUrl ?? null,
      features: service.features ?? null,
    };
    this.services.set(id, newService);
    return newService;
  }

  // Products
  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: number): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(product => product.category === category);
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const id = this.currentProductId++;
    const newProduct: Product = {
      ...product,
      id,
      priceRange: product.priceRange ?? null,
      imageUrl: product.imageUrl ?? null,
      inStock: product.inStock ?? true,
    };
    this.products.set(id, newProduct);
    return newProduct;
  }

  // Packages
  async getPackages(): Promise<Package[]> {
    return Array.from(this.packages.values());
  }

  async getPackage(id: number): Promise<Package | undefined> {
    return this.packages.get(id);
  }

  async getPackagesByCategory(category: string): Promise<Package[]> {
    return Array.from(this.packages.values()).filter(pkg => pkg.category === category);
  }

  async createPackage(packageData: InsertPackage): Promise<Package> {
    const id = this.currentPackageId++;
    const newPackage: Package = {
      ...packageData,
      id,
      originalPrice: packageData.originalPrice ?? null,
      imageUrl: packageData.imageUrl ?? null,
      features: packageData.features ?? null,
      isPopular: packageData.isPopular ?? false,
    };
    this.packages.set(id, newPackage);
    return newPackage;
  }

  // Blog Posts
  async getBlogPosts(): Promise<BlogPost[]> {
    return Array.from(this.blogPosts.values()).sort((a, b) => {
      const dateA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
      const dateB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
      return dateB - dateA;
    });
  }

  async getBlogPost(id: number): Promise<BlogPost | undefined> {
    return this.blogPosts.get(id);
  }

  async getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
    return Array.from(this.blogPosts.values()).find(p => p.slug === slug);
  }

  async createBlogPost(post: InsertBlogPost & { publishedAt?: Date }): Promise<BlogPost> {
    const id = this.currentBlogPostId++;
    const newPost: BlogPost = {
      ...post,
      id,
      publishedAt: post.publishedAt ?? new Date(),
      imageUrl: post.imageUrl ?? null,
      slug: post.slug ?? "",
      tags: post.tags ?? null,
      metaTitle: post.metaTitle ?? null,
      author: post.author ?? null,
    };
    this.blogPosts.set(id, newPost);
    return newPost;
  }

  // Bookings
  async getBookings(): Promise<Booking[]> {
    return Array.from(this.bookings.values());
  }

  async getBooking(id: number): Promise<Booking | undefined> {
    return this.bookings.get(id);
  }

  async createBooking(booking: InsertBooking): Promise<Booking> {
    const id = this.currentBookingId++;
    const newBooking: Booking = { 
      ...booking, 
      id, 
      status: "pending",
      createdAt: new Date(),
      clientPhone: booking.clientPhone ?? null,
      preferredDate: booking.preferredDate ?? null,
      preferredTime: booking.preferredTime ?? null,
      dogBreed: booking.dogBreed ?? null,
      dogAge: booking.dogAge ?? null,
      dogWeight: booking.dogWeight ?? null,
      behaviorConcerns: booking.behaviorConcerns ?? null,
      previousTraining: booking.previousTraining ?? null,
      veterinaryInfo: booking.veterinaryInfo ?? null,
      emergencyContact: booking.emergencyContact ?? null,
    };
    this.bookings.set(id, newBooking);
    return newBooking;
  }

  // Consultations
  async getConsultations(): Promise<Consultation[]> {
    return Array.from(this.consultations.values());
  }

  async createConsultation(consultation: InsertConsultation): Promise<Consultation> {
    const id = this.currentConsultationId++;
    const newConsultation: Consultation = { 
      ...consultation, 
      id, 
      status: "pending",
      createdAt: new Date(),
      preferredCallTime: consultation.preferredCallTime ?? null,
      dogInfo: consultation.dogInfo ?? null,
      concerns: consultation.concerns ?? null,
    };
    this.consultations.set(id, newConsultation);
    return newConsultation;
  }

  // Contact Submissions
  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values());
  }

  async createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission> {
    const id = this.currentContactSubmissionId++;
    const newSubmission: ContactSubmission = { 
      ...submission, 
      id, 
      status: "new",
      createdAt: new Date(),
      service: submission.service ?? null,
      message: submission.message ?? null,
      phone: submission.phone ?? null,
      serviceArea: submission.serviceArea ?? null,
    };
    this.contactSubmissions.set(id, newSubmission);
    return newSubmission;
  }

  // Cart Items
  async getCartItems(sessionId: string): Promise<CartItem[]> {
    return Array.from(this.cartItems.values()).filter(item => item.sessionId === sessionId);
  }

  async addToCart(item: InsertCartItem): Promise<CartItem> {
    const id = this.currentCartItemId++;
    const newItem: CartItem = { 
      ...item, 
      id, 
      createdAt: new Date(),
      quantity: item.quantity ?? 1,
    };
    this.cartItems.set(id, newItem);
    return newItem;
  }

  async updateCartItem(id: number, quantity: number): Promise<CartItem | undefined> {
    const item = this.cartItems.get(id);
    if (item) {
      item.quantity = quantity;
      this.cartItems.set(id, item);
      return item;
    }
    return undefined;
  }

  async removeFromCart(id: number): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  async clearCart(sessionId: string): Promise<boolean> {
    const items = await this.getCartItems(sessionId);
    items.forEach(item => this.cartItems.delete(item.id));
    return true;
  }

  async getTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values()).filter(t => t.isActive);
  }

  async getTestimonial(id: number): Promise<Testimonial | undefined> {
    return this.testimonials.get(id);
  }

  async createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial> {
    const id = this.currentTestimonialId++;
    const newTestimonial: Testimonial = {
      ...testimonial,
      id,
      createdAt: new Date(),
      isActive: true,
      location: testimonial.location ?? null,
      service: testimonial.service ?? null,
      dogName: testimonial.dogName ?? null,
    };
    this.testimonials.set(id, newTestimonial);
    return newTestimonial;
  }

  async getSubscribers(): Promise<Subscriber[]> {
    return Array.from(this.subscribers.values()).filter(s => s.isActive);
  }

  async createSubscriber(subscriber: InsertSubscriber): Promise<Subscriber> {
    const id = this.currentSubscriberId++;
    const newSubscriber: Subscriber = {
      ...subscriber,
      id,
      subscribedAt: new Date(),
      isActive: true
    };
    this.subscribers.set(id, newSubscriber);
    return newSubscriber;
  }
}

export const storage = new MemStorage();
