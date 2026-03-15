// src/data/siteData.js
// Central data store — update here to reflect across the site

export const COMPANY = {
  name: "DigiTransform India",
  tagline: "Powering Indian Businesses Online",
  phone: "+91 98765 43210",
  email: "hello@digitransformindia.com",
  whatsapp: "919876543210",
  whatsappMsg: "Hi, I'm interested in getting a website for my business",
  address: "New Delhi, India",
  hours: "Mon–Sat, 9am–7pm",
  gst: "07AABCD1234E1Z5",
  social: {
    instagram: "https://instagram.com/digitransformindia",
    linkedin: "https://linkedin.com/company/digitransformindia",
  },
};

export const STATS = [
  { value: 50, suffix: "+", label: "Businesses Helped" },
  { value: 6, suffix: "", label: "Industries Served" },
  { value: 3, suffix: "", label: "Cities Active" },
  { value: 100, suffix: "%", label: "On-Time Delivery" },
];

export const SERVICES = [
  {
    id: "website",
    icon: "Monitor",
    title: "Website Development",
    tagline: "Professional websites that bring you customers 24/7",
    description:
      "A professionally built website puts your business on the map — literally. We design fast, mobile-first sites that rank on Google and convert visitors into customers.",
    whoFor: ["Restaurants", "Clinics", "Salons", "Retail Shops", "Real Estate", "Coaching Centres", "Gyms", "Furniture Stores"],
    includes: [
      "Custom design tailored to your brand",
      "Mobile-responsive on all devices",
      "WhatsApp & contact form integration",
      "Google Maps embed + basic SEO",
      "Fast loading — under 3 seconds",
      "SSL certificate & secure hosting",
    ],
    types: ["Business Websites", "E-commerce Stores", "Booking Websites", "Restaurant Sites", "Real Estate Listing", "Portfolio Sites"],
    example: "A furniture store in Delhi launched an online catalogue with WhatsApp ordering — out-of-city sales went from ₹0 to 30% of total revenue within 3 months.",
    color: "#1a3c6e",
  },
  {
    id: "app",
    icon: "Smartphone",
    title: "Mobile App Development",
    tagline: "Apps for booking, ordering, loyalty, and more",
    description:
      "Give your customers a direct line to your business on their phone. From food ordering to service booking, we build clean, functional apps your customers will actually use.",
    whoFor: ["Restaurants & Food Businesses", "Service Providers", "Retailers", "Healthcare Clinics", "Fitness Studios"],
    includes: [
      "Android and/or iOS app",
      "Clean, intuitive UI your customers will love",
      "Backend panel to manage orders & bookings",
      "Push notifications for offers & updates",
      "Payment gateway integration",
      "App Store & Play Store submission",
    ],
    types: ["E-commerce Apps", "Food Ordering Apps", "Service Booking Apps", "Customer Loyalty Apps", "Inventory Management Apps"],
    example: "A Gurugram salon launched a booking app — no-shows dropped by 60% and repeat bookings increased 3x within 2 months of launch.",
    color: "#7c3aed",
  },
  {
    id: "ecommerce",
    icon: "ShoppingCart",
    title: "E-commerce Setup",
    tagline: "Sell online through your own store or major marketplaces",
    description:
      "Whether you want your own branded store or want to start selling on Amazon, Flipkart, and Meesho — we handle the full setup so you can focus on selling.",
    whoFor: ["Clothing & Fashion", "Furniture Stores", "Food & Grocery", "Electronics", "Accessories & Jewellery"],
    includes: [
      "Your own online store with full branding control",
      "OR marketplace setup on Amazon, Flipkart, Meesho",
      "Product catalogue with photos & descriptions",
      "Payment gateway & GST invoicing",
      "Order management dashboard",
      "Delivery partner integration",
    ],
    types: ["Own Store", "Amazon Seller", "Flipkart Seller", "Meesho Seller", "Multi-channel Setup"],
    example: "A Jaipur clothing brand went from zero online presence to ₹80,000/month in online orders within 90 days of launching on Meesho + their own store.",
    color: "#0891b2",
  },
  {
    id: "digital-setup",
    icon: "Globe",
    title: "Digital Business Setup",
    tagline: "Everything configured, from scratch, in one go",
    description:
      "No digital presence at all? We set everything up from scratch — Google profile, email, payments, WhatsApp Business — so your business is findable, credible, and ready to take orders.",
    whoFor: ["New Businesses", "Traditional Offline Businesses", "Shops with No Online Presence", "Family-Run Businesses"],
    includes: [
      "Google Business Profile setup & optimisation",
      "Domain registration & professional hosting",
      "Professional email (you@yourbusiness.com)",
      "Razorpay / PayU payment gateway",
      "WhatsApp Business account configuration",
      "Instagram & Facebook profile setup",
    ],
    types: [],
    example: "A Noida sweet shop got their Google profile set up — now they appear in 'sweet shops near me' searches and get 20+ new customer calls per week.",
    color: "#059669",
  },
  {
    id: "automation",
    icon: "Zap",
    title: "Business Automation",
    tagline: "Stop doing manually what a system can do for you",
    description:
      "Growing businesses waste hours every day on follow-ups, stock counting, and manual reports. We build smart systems that do it automatically — saving you time and money.",
    whoFor: ["Growing SMBs", "Retail Chains", "Service Businesses with 10+ Staff", "Businesses with High Lead Volume"],
    includes: [
      "CRM for managing leads & customer history",
      "Sales dashboard with real-time data",
      "Employee attendance & management",
      "Inventory tracking with low-stock alerts",
      "WhatsApp automation for order updates",
      "Custom analytics dashboards",
    ],
    types: [],
    example: "A Delhi distributor automated their daily reporting and follow-ups — saved 3 hours/day and improved collections by 40% in the first month.",
    color: "#d97706",
  },
  {
    id: "maintenance",
    icon: "Settings",
    title: "Monthly Maintenance",
    tagline: "We manage and grow your digital presence every month",
    description:
      "A website or app isn't a one-time thing. We stay with you — monitoring, improving, and growing your online presence every single month.",
    whoFor: ["Any Business with a Website or App", "Businesses Wanting Ongoing Growth"],
    includes: [
      "Basic: Security updates, minor content edits, uptime monitoring",
      "Standard: + SEO updates, content additions, monthly report",
      "Premium: + Full content management, analytics review, priority support",
    ],
    types: ["Basic Plan", "Standard Plan", "Premium Plan"],
    example: "A Mumbai clinic on our Standard plan grew from page 3 to position 1 on Google for 'dentist Andheri' in 4 months — purely through consistent SEO work.",
    color: "#dc2626",
  },
];

export const WHY_US = [
  { icon: "IndianRupee", title: "Affordable for SMBs", desc: "Our pricing is built for real Indian businesses, not enterprise budgets." },
  { icon: "Zap", title: "Fast Delivery", desc: "Most projects delivered in 2–4 weeks, not months." },
  { icon: "Layers", title: "End-to-End Service", desc: "From domain to deployment to monthly management — one partner for everything." },
  { icon: "MapPin", title: "We Understand India", desc: "We know your customers, your market, and your specific challenges." },
  { icon: "Eye", title: "Transparent Process", desc: "No hidden costs, no technical confusion — you always know what's happening." },
  { icon: "HeartHandshake", title: "We Don't Disappear", desc: "Ongoing support, maintenance, and growth — we stay with you after launch." },
];

export const PACKAGES = [
  {
    name: "Starter",
    icon: "Rocket",
    scope: "Basic website, domain & hosting setup, Google Business Profile, professional email",
    bestFor: "New or small businesses going online for the first time",
    features: ["5-page business website", "Mobile-responsive design", "Google Business Profile", "Professional email setup", "WhatsApp integration", "1 month free support"],
    highlight: false,
  },
  {
    name: "Growth",
    icon: "TrendingUp",
    scope: "Full business or e-commerce website, payment gateway, SEO setup, social media integration",
    bestFor: "Businesses ready to sell online and attract more customers",
    features: ["Up to 15-page website or store", "E-commerce with payment gateway", "SEO setup & optimisation", "Social media integration", "Google Analytics setup", "3 months free support"],
    highlight: true,
  },
  {
    name: "Scale",
    icon: "Crown",
    scope: "Custom mobile app, business automation, full digital setup, monthly management",
    bestFor: "Established businesses looking to systemise, scale, and grow",
    features: ["Custom mobile app (Android/iOS)", "Business automation system", "Full digital setup", "Monthly maintenance included", "Priority support", "Dedicated project manager"],
    highlight: false,
  },
];

export const PROJECTS = [
  {
    id: 1,
    name: "Spice Route Restaurant",
    category: "Restaurant",
    industry: "restaurant",
    result: "Online inquiries increased 5x in 60 days",
    description: "Full restaurant website with menu, online table booking, and WhatsApp ordering integration.",
    tags: ["Website", "WhatsApp Integration", "SEO"],
    gradient: "linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)",
  },
  {
    id: 2,
    name: "HealthFirst Clinic",
    category: "Healthcare",
    industry: "healthcare",
    result: "120 new appointment bookings in first month",
    description: "Online appointment booking system with patient portal and Google Maps integration.",
    tags: ["Website", "Booking System", "Google Profile"],
    gradient: "linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%)",
  },
  {
    id: 3,
    name: "Casa Furniture",
    category: "Retail",
    industry: "retail",
    result: "30% of revenue now from out-of-city orders",
    description: "E-commerce store with product catalogue, WhatsApp ordering, and payment gateway.",
    tags: ["E-commerce", "WhatsApp Ordering", "Payment Gateway"],
    gradient: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
  },
  {
    id: 4,
    name: "Glow Beauty Salon",
    category: "Salon",
    industry: "salon",
    result: "Walk-ins increased 40% within 90 days",
    description: "Booking website with Instagram integration and Google Business Profile optimisation.",
    tags: ["Website", "Online Booking", "Instagram"],
    gradient: "linear-gradient(135deg, #ec4899 0%, #be185d 100%)",
  },
  {
    id: 5,
    name: "BrightMinds Academy",
    category: "Education",
    industry: "education",
    result: "Admissions enquiries doubled in 45 days",
    description: "Education portal with course listings, enquiry form, and WhatsApp automation.",
    tags: ["Website", "WhatsApp Automation", "SEO"],
    gradient: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
  },
  {
    id: 6,
    name: "Metro Electronics",
    category: "E-commerce",
    industry: "ecommerce",
    result: "₹2.4L in online sales in first 60 days",
    description: "Full e-commerce store with Razorpay, inventory management, and marketplace listing.",
    tags: ["E-commerce", "Razorpay", "Amazon Setup"],
    gradient: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
  },
];

export const TESTIMONIALS = [
  {
    name: "Rajesh Sharma",
    business: "Sharma Furniture House",
    city: "Delhi",
    quote: "Before DigiTransform, we were completely invisible online. Now we get 15–20 enquiries from other cities every week. Our online sales are 30% of total revenue. Best investment we made.",
    rating: 5,
    initials: "RS",
    color: "#1a3c6e",
  },
  {
    name: "Dr. Priya Mehta",
    business: "HealthFirst Clinic",
    city: "Gurgaon",
    quote: "The appointment booking system they built changed how we operate. No more missed calls or manual registers. 120 new patients in the first month — the website paid for itself in 2 weeks.",
    rating: 5,
    initials: "PM",
    color: "#0891b2",
  },
  {
    name: "Anita Bose",
    business: "Glow Beauty Salon",
    city: "Noida",
    quote: "I was nervous about going digital — I'm not technical at all. They handled everything and explained it in simple language. My salon now shows up first on Google. Walk-ins went up 40%.",
    rating: 5,
    initials: "AB",
    color: "#ec4899",
  },
  {
    name: "Suresh Patel",
    business: "Metro Electronics",
    city: "Ahmedabad",
    quote: "The e-commerce store + Amazon setup was exactly what we needed. ₹2.4 lakh in online sales in the first 60 days. The team was fast, honest, and never disappeared after launch.",
    rating: 5,
    initials: "SP",
    color: "#d97706",
  },
];

export const CASE_STUDY = {
  client: "Casa Furniture — Delhi",
  industry: "Furniture Retail",
  situation:
    "Casa Furniture had been operating for 8 years with a loyal local customer base. Their showroom in West Delhi did steady business — but 100% of their customers came through walk-ins or word-of-mouth. They had no website, no Google presence, and no way to reach customers outside their neighbourhood. The owner, Vikram Arora, had watched competitors with websites start getting calls from across Delhi and even from other cities.",
  solution:
    "We built a full product catalogue website with high-quality furniture photos, category browsing, WhatsApp-based inquiry system, and complete Google Business Profile optimisation. The entire project was delivered in 18 days.",
  results: [
    "Online enquiries: 0 → 35+ per month within 60 days",
    "Out-of-city orders: 0 → 30% of total revenue by month 3",
    "Google Search appearance: Not found → Top 3 for 'furniture store Delhi'",
    "WhatsApp leads: 20+ per week from new customers",
  ],
  quote:
    "I always thought a website was only for big companies. DigiTransform showed me it's the single best thing I could have done for my business. We now get calls from customers in Noida, Faridabad, even Jaipur.",
  quotee: "Vikram Arora, Owner — Casa Furniture",
};
