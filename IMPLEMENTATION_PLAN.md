# End-of-Line Packaging Automation - Landing Page Implementation Plan

## Project Overview

A comprehensive landing page for a Malaysia-based end-of-line packaging automation company targeting international customers in medical devices, pharmaceuticals, gloves, and FMCG sectors.

### Key Features
- One-stop solution showcasing (design, delivery, installation, maintenance)
- Testimonials carousel
- Animated landing CTA with brand name reveal
- Floating chatbot widget
- Contact form with Supabase backend
- Multi-page structure (Home, About, Blog, Investors, Gallery, Contact)
- Mobile-responsive design
- SSL-secured production deployment

---

## Technical Stack

| Component | Technology | Version | Purpose |
|-----------|------------|---------|---------|
| Framework | NuxtJS | 3.x | SSR, SEO, Vue-based architecture |
| Styling | TailwindCSS | 3.x | Utility-first responsive CSS |
| Animations | Anime.js | 3.x | Page transitions, scroll effects, micro-interactions |
| Database | Supabase | Latest | PostgreSQL backend, storage, auth |
| Containerization | Docker | Latest | Local dev, staging, production |
| Web Server | Nginx | Alpine | Reverse proxy, static assets |
| SSL | Certbot | Latest | HTTPS certificate management |

---

## Project Structure

```
packaging-automation/
├── app/                          # Nuxt 3 app directory
│   ├── components/               # Reusable Vue components
│   │   ├── ui/                   # Base UI components
│   │   │   ├── Button.vue
│   │   │   ├── Card.vue
│   │   │   ├── Modal.vue
│   │   │   └── Input.vue
│   │   ├── layout/               # Layout components
│   │   │   ├── Navbar.vue
│   │   │   ├── Footer.vue
│   │   │   ├── ChatWidget.vue
│   │   │   └── MobileMenu.vue
│   │   ├── sections/             # Page sections
│   │   │   ├── HeroSection.vue
│   │   │   ├── IndustriesSection.vue
│   │   │   ├── ServicesSection.vue
│   │   │   ├── TestimonialsSection.vue
│   │   │   ├── CtaSection.vue
│   │   │   ├── ContactSection.vue
│   │   │   └── PartnersSection.vue
│   │   └── animations/           # Anime.js animation components
│   │       ├── TextReveal.vue
│   │       ├── FadeIn.vue
│   │       ├── StaggerList.vue
│   │       └── ParallaxWrapper.vue
│   ├── composables/              # Vue composables
│   │   ├── useAnime.ts           # Anime.js helper
│   │   ├── useScrollAnimation.ts
│   │   ├── useSupabase.ts
│   │   └── useContactForm.ts
│   ├── layouts/                  # Nuxt layouts
│   │   ├── default.vue           # Main layout
│   │   └── plain.vue             # Landing page only
│   ├── pages/                    # Application routes
│   │   ├── index.vue             # Landing page
│   │   ├── about.vue             # Company profile
│   │   ├── blog/                 # Newsletter/Blog
│   │   │   ├── index.vue
│   │   │   └── [slug].vue
│   │   ├── investors.vue         # Investors page
│   │   ├── gallery/              # Past projects + products
│   │   │   ├── index.vue
│   │   │   ├── projects.vue
│   │   │   └── products.vue
│   │   └── contact.vue           # Contact page
│   ├── plugins/                  # Nuxt plugins
│   │   ├── anime.client.ts       # Anime.js client plugin
│   │   └── supabase.client.ts    # Supabase client
│   ├── server/                   # Server-side code
│   │   ├── api/                  # API routes
│   │   │   ├── contact.post.ts
│   │   │   ├── testimonials.get.ts
│   │   │   └── blog.get.ts
│   │   └── middleware/           # Server middleware
│   ├── stores/                   # Pinia stores
│   │   ├── contact.ts
│   │   └── ui.ts
│   ├── assets/                   # Static assets
│   │   ├── css/
│   │   │   └── main.css
│   │   └── images/
│   └── nuxt.config.ts
├── migrations/                   # Supabase SQL migrations
│   ├── 001_create_contacts.sql
│   ├── 002_create_testimonials.sql
│   ├── 003_create_blog_posts.sql
│   ├── 004_create_subscribers.sql
│   └── 005_create_inquiries.sql
├── docker/
│   ├── local/
│   │   └── docker-compose.yml
│   ├── staging/
│   │   └── docker-compose.yml
│   └── production/
│       ├── docker-compose.yml
│       ├── nginx/
│       │   ├── nginx.conf
│       │   └── ssl.conf
│       └── init-letsencrypt.sh
├── .env.example
├── .env.local
├── .env.staging
├── .env.production
├── Dockerfile
├── Dockerfile.dev
└── package.json
```

---

## Page Structure & Content

### 1. Landing Page (`/`)

**Navbar** (Sticky, glassmorphism on scroll)
- Logo (left)
- Navigation links (center): Home, About, Services, Gallery, Blog, Contact
- CTA button (right): "Get Quote"
- Mobile: Hamburger menu with slide-out drawer

**Hero Section**
- Animated brand name using splitText + anime.js
- Tagline: "End-to-End Packaging Automation Solutions"
- Subheadline: "From Design to Delivery - Complete Solutions for Medical, Pharmaceutical, and FMCG Industries"
- Two CTAs: "Explore Solutions" (primary) + "Contact Us" (secondary)
- Background: Gradient overlay on industrial image

**Industries Section**
- Heading: "Industries We Serve"
- 4 cards with icons:
  1. Medical Devices - Sterile packaging automation
  2. Pharmaceuticals - GMP-compliant systems
  3. Gloves - High-speed packaging lines
  4. FMCG - Flexible packaging solutions
- Hover effect: Card lifts, icon scales

**Services Section**
- Heading: "Your One-Stop Solution"
- 5 service cards:
  1. **Consultation & Design** - Custom packaging line design
  2. **Manufacturing** - In-house production
  3. **Installation** - On-site setup and commissioning
  4. **Training** - Operator and maintenance training
  5. **After-Sales Support** - 24/7 maintenance and spare parts
- Timeline-style layout on desktop

**Testimonials Section**
- Heading: "What Our Clients Say"
- Auto-rotating carousel (5 seconds)
- 3 testimonials visible:
  - Quote, author name, title, company, 5-star rating
  - Navigation dots + arrows
- Data from Supabase testimonials table

**Projects Preview Section**
- Heading: "Featured Projects"
- 3 project cards with image, title, location, industry
- "View All Projects" button linking to gallery

**CTA Section**
- Full-width banner
- Heading: "Ready to Automate Your Packaging Line?"
- Subtext: "Get a free consultation and quote today"
- Button: "Contact Our Team"

**Footer**
- 4-column layout:
  - Column 1: Logo + company description + social links
  - Column 2: Quick Links (sitemap)
  - Column 3: Services
  - Column 4: Contact information
- Bottom bar: Copyright + Privacy Policy + Terms

**Floating Chat Widget** (Bottom right)
- Circular button with chat icon
- Opens modal with quick contact form
- Name, Email, Question fields
- "Start Chat" button

---

### 2. About Us Page (`/about`)

**Hero**
- Company mission statement
- Large background image of facility

**Company Profile**
- History timeline
- Milestones and achievements
- Manufacturing capabilities
- Quality certifications (ISO, GMP, etc.)

**Team Section**
- Key management team photos
- Names and titles

**Why Choose Us**
- 6 value propositions with icons
- Malaysia-based with global reach

---

### 3. Blog/Newsletter (`/blog`)

**Blog Listing (`/blog`)**
- Grid of blog posts
- Filter by category
- Pagination
- Search functionality

**Single Blog Post (`/blog/[slug]`)**
- Cover image
- Title, author, date, reading time
- Rich text content
- Related posts
- Email subscription form

**Newsletter Subscription**
- Sidebar widget
- Email input
- Industry selection dropdown
- "Subscribe" button

---

### 4. Investors Page (`/investors`)

**Financial Highlights**
- Key metrics cards
- Revenue growth chart

**Reports Section**
- Annual reports (PDF downloads)
- Quarterly updates
- Governance documents

**Stock Information**
- Stock ticker (if applicable)
- Price chart

**Contact IR**
- Investor relations contact form

---

### 5. Gallery (`/gallery`)

**Overview Page (`/gallery`)**
- Two tabs: Projects | Products
- Featured items from both categories

**Projects Gallery (`/gallery/projects`)**
- Filter by: Industry, Location, Year
- Grid of project cards
- Each card: Image, title, client, location, description
- Lightbox on click

**Products Gallery (`/gallery/products`)**
- Filter by: Category, Application
- Product catalog cards
- Specifications on click
- "Request Quote" button per product

---

### 6. Contact Page (`/contact`)

**Contact Form**
- Fields: Name, Email, Company, Phone, Industry (dropdown), Message
- Submit button
- Success/error states
- Data saved to Supabase contacts table

**Office Locations**
- Malaysia HQ (main)
- International offices (if any)
- Addresses with maps (Google Maps embed)

**Contact Information**
- Phone numbers
- Email addresses
- Business hours

---

## Supabase Database Schema

### Migration 001: Contacts Table
```sql
-- Contact form submissions
create table contacts (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  company text,
  phone text,
  industry text,
  message text not null,
  status text default 'pending' check (status in ('pending', 'contacted', 'qualified', 'closed')),
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Indexes for performance
create index idx_contacts_status on contacts(status);
create index idx_contacts_created_at on contacts(created_at desc);

-- Row Level Security (RLS)
alter table contacts enable row level security;

-- Allow insert from public (for contact form)
create policy "Allow public insert" on contacts
  for insert to anon with check (true);

-- Allow read/update only for authenticated admin
create policy "Allow admin read" on contacts
  for select to authenticated using (true);
```

### Migration 002: Testimonials Table
```sql
-- Customer testimonials
create table testimonials (
  id uuid default gen_random_uuid() primary key,
  author_name text not null,
  author_title text,
  company text not null,
  content text not null,
  rating integer check (rating >= 1 and rating <= 5),
  avatar_url text,
  is_featured boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Indexes
create index idx_testimonials_featured on testimonials(is_featured);
create index idx_testimonials_rating on testimonials(rating desc);

-- RLS
alter table testimonials enable row level security;
create policy "Allow public read" on testimonials for select to anon using (true);
```

### Migration 003: Blog Posts Table
```sql
-- Blog/Newsletter content
create table blog_posts (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  slug text unique not null,
  excerpt text,
  content text not null,
  cover_image text,
  author text,
  tags text[],
  published boolean default false,
  published_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Indexes
create index idx_blog_posts_published on blog_posts(published, published_at desc);
create index idx_blog_posts_slug on blog_posts(slug);
create index idx_blog_posts_tags on blog_posts using gin(tags);

-- RLS
alter table blog_posts enable row level security;
create policy "Allow public read published" on blog_posts 
  for select to anon using (published = true);
```

### Migration 004: Subscribers Table
```sql
-- Newsletter subscribers
create table subscribers (
  id uuid default gen_random_uuid() primary key,
  email text unique not null,
  name text,
  industry text,
  subscribed boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  unsubscribed_at timestamp with time zone
);

-- Indexes
create index idx_subscribers_email on subscribers(email);
create index idx_subscribers_active on subscribers(subscribed) where subscribed = true;

-- RLS
alter table subscribers enable row level security;
create policy "Allow public insert" on subscribers for insert to anon with check (true);
```

### Migration 005: Inquiries Table (Chatbot)
```sql
-- Chatbot conversations and inquiries
create table inquiries (
  id uuid default gen_random_uuid() primary key,
  session_id text,
  name text,
  email text,
  question text not null,
  is_chatbot boolean default true,
  status text default 'open' check (status in ('open', 'in_progress', 'resolved', 'closed')),
  created_at timestamp with time zone default timezone('utc'::text, now()),
  resolved_at timestamp with time zone
);

-- Indexes
create index idx_inquiries_session on inquiries(session_id);
create index idx_inquiries_status on inquiries(status);

-- RLS
alter table inquiries enable row level security;
create policy "Allow public insert" on inquiries for insert to anon with check (true);
```

### Migration 006: Projects Table
```sql
-- Past projects for gallery
create table projects (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  client_name text,
  location text,
  industry text,
  description text,
  completion_date date,
  images text[], -- Array of image URLs
  is_featured boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Indexes
create index idx_projects_industry on projects(industry);
create index idx_projects_featured on projects(is_featured);

-- RLS
alter table projects enable row level security;
create policy "Allow public read" on projects for select to anon using (true);
```

### Migration 007: Products Table
```sql
-- Product catalog
create table products (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  slug text unique not null,
  category text,
  description text,
  specifications jsonb, -- Flexible JSON for specs
  images text[],
  brochure_url text,
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Indexes
create index idx_products_category on products(category);
create index idx_products_slug on products(slug);

-- RLS
alter table products enable row level security;
create policy "Allow public read active" on products 
  for select to anon using (is_active = true);
```

---

## Animation Strategy (Anime.js)

### Core Animation Patterns

#### 1. Hero Text Reveal (Landing CTA)
```javascript
// Using anime.js splitText for brand name animation
import { animate, stagger, splitText } from 'animejs';

const heroTextAnimation = () => {
  const { chars } = splitText('.hero-brand-name', { 
    words: false, 
    chars: true 
  });

  animate(chars, {
    // Bouncing letter animation
    y: [
      { to: '-2.75rem', ease: 'outExpo', duration: 600 },
      { to: 0, ease: 'outBounce', duration: 800, delay: 100 }
    ],
    // Rotation effect
    rotate: {
      from: '-1turn',
      delay: 0
    },
    // Stagger each character
    delay: stagger(50),
    ease: 'inOutCirc',
    loopDelay: 1000,
    loop: true
  });
};
```

#### 2. Scroll-Triggered Animations
```typescript
// composables/useScrollAnimation.ts
export const useScrollAnimation = () => {
  const fadeInUp = (element: HTMLElement, delay: number = 0) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animate(element, {
            opacity: [0, 1],
            translateY: [30, 0],
            duration: 800,
            delay: delay,
            ease: 'outCubic'
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    
    observer.observe(element);
  };

  const staggerList = (container: HTMLElement, selector: string) => {
    const items = container.querySelectorAll(selector);
    items.forEach((item, index) => {
      fadeInUp(item as HTMLElement, index * 100);
    });
  };

  return { fadeInUp, staggerList };
};
```

#### 3. Page Transitions
```typescript
// plugins/anime.client.ts
export default defineNuxtPlugin(() => {
  // Page transition animations
  const pageTransition = {
    name: 'page-transition',
    mode: 'out-in',
    onBeforeEnter: (el: HTMLElement) => {
      el.style.opacity = '0';
    },
    onEnter: (el: HTMLElement, done: () => void) => {
      animate(el, {
        opacity: [0, 1],
        translateX: [-20, 0],
        duration: 400,
        ease: 'outCubic',
        complete: done
      });
    },
    onLeave: (el: HTMLElement, done: () => void) => {
      animate(el, {
        opacity: [1, 0],
        translateX: [0, 20],
        duration: 300,
        ease: 'inCubic',
        complete: done
      });
    }
  };

  return { pageTransition };
});
```

#### 4. Micro-interactions
```typescript
// Button hover effects
const buttonHover = (button: HTMLElement) => {
  button.addEventListener('mouseenter', () => {
    animate(button, {
      scale: 1.05,
      boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
      duration: 300,
      ease: 'outCubic'
    });
  });

  button.addEventListener('mouseleave', () => {
    animate(button, {
      scale: 1,
      boxShadow: '0 0 0 rgba(0,0,0,0)',
      duration: 300,
      ease: 'outCubic'
    });
  });
};

// Card lift effect
const cardHover = (card: HTMLElement) => {
  card.addEventListener('mouseenter', () => {
    animate(card, {
      translateY: -10,
      boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
      duration: 400,
      ease: 'outCubic'
    });
  });

  card.addEventListener('mouseleave', () => {
    animate(card, {
      translateY: 0,
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      duration: 400,
      ease: 'outCubic'
    });
  });
};
```

#### 5. Parallax Effects
```typescript
// Parallax scrolling for background elements
const parallaxEffect = (element: HTMLElement, speed: number = 0.5) => {
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrolled = window.pageYOffset;
        const yPos = -(scrolled * speed);
        element.style.transform = `translate3d(0, ${yPos}px, 0)`;
        ticking = false;
      });
      ticking = true;
    }
  });
};
```

#### 6. Counter Animation
```typescript
// Animated number counter
const counterAnimation = (element: HTMLElement, target: number, duration: number = 2000) => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animate(element, {
          innerHTML: [0, target],
          duration: duration,
          easing: 'outExpo',
          round: 1,
          update: function(anim) {
            element.innerHTML = Math.round(anim.progress * target / 100).toLocaleString();
          }
        });
        observer.unobserve(entry.target);
      }
    });
  });

  observer.observe(element);
};
```

### Animation Implementation Map

| Component | Animation Type | Trigger |
|-----------|---------------|---------|
| Hero brand name | splitText bounce + rotate | Page load |
| Hero subtitle | Fade in up | Page load (300ms delay) |
| Hero CTAs | Scale in | Page load (600ms delay) |
| Industry cards | Stagger fade in up | Scroll into view |
| Service cards | Slide in from left/right | Scroll into view |
| Testimonial carousel | Fade crossfade | Auto + manual |
| Project cards | Scale + fade in | Scroll into view |
| CTA section | Parallax background | Scroll |
| Stats counter | Number count up | Scroll into view |
| Navbar | Glassmorphism | Scroll > 100px |
| Page transitions | Slide + fade | Route change |
| Button hovers | Scale + shadow | Hover |
| Card hovers | Lift + shadow | Hover |
| Form inputs | Border color + scale | Focus |
| Chat widget | Scale in | Click |

---

## Responsive Design Strategy

### Breakpoints (TailwindCSS)

```javascript
// tailwind.config.ts
export default {
  theme: {
    screens: {
      'sm': '640px',   // Mobile landscape
      'md': '768px',   // Tablet
      'lg': '1024px',  // Desktop
      'xl': '1280px',  // Large desktop
      '2xl': '1536px', // Extra large
    },
  }
}
```

### Mobile-First Layout Patterns

#### Grid Systems
```vue
<!-- Responsive grid for cards -->
<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
    <IndustryCard 
      v-for="industry in industries" 
      :key="industry.id" 
      :data="industry" 
    />
  </div>
</template>
```

#### Typography Scale
```css
/* Responsive typography using clamp */
.text-hero {
  font-size: clamp(2rem, 5vw, 4rem);
  line-height: 1.1;
}

.text-section-title {
  font-size: clamp(1.5rem, 3vw, 2.5rem);
}

.text-body {
  font-size: clamp(0.875rem, 1.5vw, 1rem);
}
```

#### Navigation Patterns
```vue
<!-- Desktop vs Mobile Navigation -->
<template>
  <nav>
    <!-- Desktop menu -->
    <div class="hidden lg:flex items-center space-x-8">
      <NavLink v-for="link in links" :key="link.path" :to="link.path">
        {{ link.label }}
      </NavLink>
    </div>
    
    <!-- Mobile hamburger -->
    <button class="lg:hidden" @click="toggleMobileMenu">
      <MenuIcon />
    </button>
    
    <!-- Mobile drawer -->
    <MobileMenu v-model="isMobileMenuOpen" :links="links" />
  </nav>
</template>
```

#### Spacing System
```css
/* Consistent responsive spacing */
.section-padding {
  padding-top: clamp(3rem, 8vw, 6rem);
  padding-bottom: clamp(3rem, 8vw, 6rem);
  padding-left: clamp(1rem, 4vw, 3rem);
  padding-right: clamp(1rem, 4vw, 3rem);
}

.container-padding {
  padding-left: clamp(1rem, 5vw, 4rem);
  padding-right: clamp(1rem, 5vw, 4rem);
}
```

#### Touch-Friendly Targets
```css
/* Minimum touch target size */
.touch-target {
  min-height: 44px;
  min-width: 44px;
}

/* Larger touch targets on mobile */
@media (max-width: 768px) {
  .btn-mobile {
    padding: 1rem 2rem;
    min-height: 48px;
  }
}
```

### Responsive Images
```vue
<NuxtPicture
  src="/images/hero.jpg"
  sizes="sm:100vw md:80vw lg:1200px"
  alt="Packaging automation facility"
  loading="lazy"
/>
```

### Performance Considerations
- Lazy load images below the fold
- Use `will-change` sparingly on animated elements
- Implement reduced motion media query for accessibility
- Optimize anime.js bundle (tree-shake unused features)

---

## Docker Configuration

### Development Environment

**Dockerfile.dev**
```dockerfile
FROM node:20-alpine

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci

# Copy source
COPY . .

# Expose port
EXPOSE 3000

# Enable polling for file changes in Docker
ENV NUXT_HOST=0.0.0.0
ENV NUXT_PORT=3000
ENV CHOKIDAR_USEPOLLING=true

# Start dev server
CMD ["npm", "run", "dev"]
```

**docker/local/docker-compose.yml**
```yaml
version: '3.8'

services:
  app:
    build:
      context: ../..
      dockerfile: Dockerfile.dev
    container_name: packaging-app-dev
    ports:
      - "3000:3000"
    volumes:
      - ../..:/app
      - /app/node_modules
      - /app/.nuxt
    environment:
      - NODE_ENV=development
      - NUXT_HOST=0.0.0.0
      - NUXT_PORT=3000
      - SUPABASE_URL=${SUPABASE_URL}
      - SUPABASE_KEY=${SUPABASE_KEY}
    networks:
      - app-network

networks:
  app-network:
    driver: bridge
```

### Staging Environment

**docker/staging/docker-compose.yml**
```yaml
version: '3.8'

services:
  app:
    build:
      context: ../..
      dockerfile: Dockerfile
    container_name: packaging-app-staging
    environment:
      - NODE_ENV=staging
      - SUPABASE_URL=${SUPABASE_URL}
      - SUPABASE_KEY=${SUPABASE_KEY}
    networks:
      - app-network

  nginx:
    image: nginx:alpine
    container_name: packaging-nginx-staging
    ports:
      - "80:80"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf
    depends_on:
      - app
    networks:
      - app-network

networks:
  app-network:
    driver: bridge
```

### Production Environment

**Dockerfile** (Production)
```dockerfile
# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
RUN npm ci

# Copy source and build
COPY . .
RUN npm run build

# Production stage
FROM node:20-alpine AS production

WORKDIR /app

# Copy built application
COPY --from=builder /app/.output ./.output

# Expose port
EXPOSE 3000

# Set environment
ENV NODE_ENV=production
ENV NUXT_HOST=0.0.0.0
ENV NUXT_PORT=3000

# Start the application
CMD ["node", ".output/server/index.mjs"]
```

**docker/production/docker-compose.yml**
```yaml
version: '3.8'

services:
  app:
    build:
      context: ../..
      dockerfile: Dockerfile
    container_name: packaging-app-prod
    restart: unless-stopped
    environment:
      - NODE_ENV=production
      - SUPABASE_URL=${SUPABASE_URL}
      - SUPABASE_KEY=${SUPABASE_KEY}
    networks:
      - app-network

  nginx:
    image: nginx:alpine
    container_name: packaging-nginx-prod
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf
      - ./nginx/ssl:/etc/nginx/ssl
      - certbot-data:/etc/letsencrypt
      - certbot-www:/var/www/certbot
    depends_on:
      - app
    networks:
      - app-network

  certbot:
    image: certbot/certbot
    container_name: packaging-certbot
    volumes:
      - certbot-data:/etc/letsencrypt
      - certbot-www:/var/www/certbot
    entrypoint: "/bin/sh -c 'trap exit TERM; while :; do certbot renew; sleep 12h & wait $${!}; done;'"
    networks:
      - app-network

volumes:
  certbot-data:
  certbot-www:

networks:
  app-network:
    driver: bridge
```

---

## Nginx Configuration

### Production Nginx Config

**docker/production/nginx/nginx.conf**
```nginx
upstream app {
    server app:3000;
}

# Rate limiting
limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;

server {
    listen 80;
    server_name _;
    
    # Redirect HTTP to HTTPS
    location / {
        return 301 https://$host$request_uri;
    }
    
    # Certbot challenge
    location /.well-known/acme-challenge/ {
        root /var/www/certbot;
    }
}

server {
    listen 443 ssl http2;
    server_name company.com www.company.com;
    
    # SSL certificates (managed by Certbot)
    ssl_certificate /etc/letsencrypt/live/company.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/company.com/privkey.pem;
    
    # SSL configuration
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256:ECDHE-ECDSA-AES256-GCM-SHA384:ECDHE-RSA-AES256-GCM-SHA384;
    ssl_prefer_server_ciphers off;
    ssl_session_cache shared:SSL:10m;
    ssl_session_timeout 10m;
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    
    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml;
    
    # Static file caching
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
        proxy_pass http://app;
    }
    
    # API rate limiting
    location /api/ {
        limit_req zone=api burst=20 nodelay;
        proxy_pass http://app;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
    
    # Main application
    location / {
        proxy_pass http://app;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        
        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }
}
```

### Certbot SSL Setup Script

**docker/production/init-letsencrypt.sh**
```bash
#!/bin/bash

# Replace with your domain and email
DOMAIN="company.com"
EMAIL="admin@company.com"

# Stop existing containers
docker-compose down

# Create dummy certificate
mkdir -p ./certbot-data/live/$DOMAIN
docker-compose run --rm --entrypoint "\"
  openssl req -x509 -nodes -newkey rsa:4096 -days 1 \\
    -keyout '/etc/letsencrypt/live/$DOMAIN/privkey.pem' \\
    -out '/etc/letsencrypt/live/$DOMAIN/fullchain.pem' \\
    -subj '/CN=localhost' \" certbot

# Start nginx
docker-compose up -d nginx

# Delete dummy certificate
rm -rf ./certbot-data/live/$DOMAIN

# Request real certificate
docker-compose run --rm --entrypoint "\"
  certbot certonly --webroot -w /var/www/certbot \\
    --email $EMAIL \\
    -d $DOMAIN \\
    -d www.$DOMAIN \\
    --rsa-key-size 4096 \\
    --agree-tos \\
    --force-renewal \\
    --non-interactive \" certbot

# Restart nginx to load new certificates
docker-compose restart nginx

echo "SSL certificates installed successfully!"
```

---

## Environment Configuration

### .env.example
```bash
# Application
NODE_ENV=development
NUXT_HOST=0.0.0.0
NUXT_PORT=3000

# Supabase
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-anon-key
SUPABASE_SERVICE_KEY=your-service-role-key

# Company Info (for SEO and contact)
COMPANY_NAME="Your Company Name"
COMPANY_EMAIL=info@company.com
COMPANY_PHONE="+60 3-XXXX XXXX"
COMPANY_ADDRESS="Your Address, Malaysia"

# Analytics (optional)
GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX

# Social Links
LINKEDIN_URL=https://linkedin.com/company/yourcompany
FACEBOOK_URL=https://facebook.com/yourcompany
YOUTUBE_URL=https://youtube.com/yourcompany
```

---

## Implementation Phases

### Phase 1: Project Setup (Week 1)
- [ ] Initialize Nuxt 3 project with TypeScript
- [ ] Configure TailwindCSS
- [ ] Install and configure anime.js
- [ ] Set up Supabase client
- [ ] Create Docker configurations for all environments
- [ ] Set up environment variables
- [ ] Create base layout components (Navbar, Footer)

### Phase 2: Database & API (Week 1)
- [ ] Create all Supabase migrations
- [ ] Set up API routes for contact form
- [ ] Set up API routes for testimonials
- [ ] Set up API routes for blog posts
- [ ] Set up API routes for gallery data
- [ ] Test database connections

### Phase 3: Landing Page (Week 2)
- [ ] Build Hero section with anime.js animation
- [ ] Build Industries section
- [ ] Build Services section
- [ ] Build Testimonials section with carousel
- [ ] Build Projects preview section
- [ ] Build CTA section
- [ ] Build Footer with sitemap
- [ ] Implement ChatWidget component
- [ ] Implement mobile-responsive navigation

### Phase 4: Content Pages (Week 3)
- [ ] About Us page with company profile
- [ ] Blog listing page with pagination
- [ ] Single blog post page
- [ ] Newsletter subscription form
- [ ] Investors page with reports
- [ ] Gallery overview page
- [ ] Projects gallery with filtering
- [ ] Products gallery with filtering

### Phase 5: Contact & Forms (Week 3)
- [ ] Contact form with validation
- [ ] Form submission to Supabase
- [ ] Success/error states
- [ ] Office locations with maps
- [ ] Contact page layout

### Phase 6: Animations & Polish (Week 4)
- [ ] Implement scroll-triggered animations
- [ ] Add page transitions
- [ ] Add micro-interactions (hover effects)
- [ ] Implement parallax effects
- [ ] Add loading states
- [ ] Performance optimization

### Phase 7: Mobile Optimization (Week 4)
- [ ] Test on mobile devices
- [ ] Optimize touch targets
- [ ] Test mobile navigation
- [ ] Optimize images for mobile
- [ ] Test all forms on mobile

### Phase 8: Production Deployment (Week 4)
- [ ] Build production Docker image
- [ ] Set up production server
- [ ] Configure Nginx
- [ ] Obtain SSL certificates
- [ ] Deploy application
- [ ] Configure domain DNS
- [ ] Test all functionality in production

---

## Key Dependencies

### package.json
```json
{
  "name": "packaging-automation-landing",
  "private": true,
  "type": "module",
  "scripts": {
    "build": "nuxt build",
    "dev": "nuxt dev",
    "generate": "nuxt generate",
    "preview": "nuxt preview",
    "postinstall": "nuxt prepare",
    "lint": "eslint .",
    "typecheck": "nuxt typecheck"
  },
  "dependencies": {
    "@nuxtjs/tailwindcss": "^6.10.0",
    "@pinia/nuxt": "^0.5.1",
    "@supabase/supabase-js": "^2.39.0",
    "animejs": "^3.2.2",
    "nuxt": "^3.9.0",
    "pinia": "^2.1.7",
    "vue": "^3.4.0"
  },
  "devDependencies": {
    "@nuxt/devtools": "latest",
    "@nuxt/eslint-config": "^0.2.0",
    "@types/animejs": "^3.1.12",
    "@types/node": "^20.10.0",
    "eslint": "^8.56.0",
    "typescript": "^5.3.0"
  }
}
```

---

## Testing Checklist

### Functionality
- [ ] All navigation links work
- [ ] Contact form submits to database
- [ ] Chat widget opens and functions
- [ ] Testimonials carousel rotates
- [ ] Blog posts load and display
- [ ] Gallery filtering works
- [ ] Mobile menu opens/closes

### Animations
- [ ] Hero text animation plays on load
- [ ] Scroll animations trigger correctly
- [ ] Page transitions are smooth
- [ ] Hover effects work on desktop
- [ ] No animation jank or performance issues
- [ ] Reduced motion preference respected

### Responsive Design
- [ ] Layout works on iPhone SE (375px)
- [ ] Layout works on iPad (768px)
- [ ] Layout works on desktop (1920px)
- [ ] Images are responsive
- [ ] Text is readable at all sizes
- [ ] Touch targets are 44px minimum

### Performance
- [ ] Lighthouse score > 90
- [ ] First Contentful Paint < 1.5s
- [ ] Time to Interactive < 3.5s
- [ ] Images are optimized
- [ ] No render-blocking resources
- [ ] Anime.js is tree-shaken

### SEO
- [ ] All pages have meta titles/descriptions
- [ ] Structured data implemented
- [ ] Sitemap generated
- [ ] Robots.txt configured
- [ ] Open Graph tags present
- [ ] Canonical URLs set

### Security
- [ ] HTTPS enforced
- [ ] Security headers present
- [ ] Rate limiting active on API
- [ ] No sensitive data in client bundle
- [ ] Input validation on forms
- [ ] XSS protection enabled

---

## Maintenance Guide

### Database Migrations
```bash
# Run migrations locally
supabase db push

# Create new migration
supabase migration new migration_name

# Reset local database
supabase db reset
```

### SSL Certificate Renewal
```bash
# SSL auto-renews via Certbot container
# To manually renew:
cd docker/production
docker-compose run --rm certbot renew
```

### Deployment
```bash
# Staging deployment
cd docker/staging
docker-compose up -d --build

# Production deployment
cd docker/production
docker-compose down
docker-compose up -d --build
```

### Backup Strategy
- Supabase provides automated backups
- For additional safety, export data weekly:
```bash
supabase db dump -f backup.sql
```

---

## Resources & References

### Documentation
- [Nuxt 3 Docs](https://nuxt.com/docs)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [Anime.js Docs](https://animejs.com/documentation)
- [Supabase Docs](https://supabase.com/docs)

### Design Inspiration
- Modern manufacturing/industrial websites
- Clean B2B SaaS landing pages
- Professional services firms

### Performance Targets
- Core Web Vitals: LCP < 2.5s, FID < 100ms, CLS < 0.1
- Lighthouse Performance: > 90
- Accessibility: WCAG 2.1 AA compliant

---

## Notes

- Replace "company.com" with actual domain throughout
- Update placeholder content with real company information
- Add real testimonials, project images, and product data
- Customize color scheme to match brand guidelines
- Test thoroughly before production deployment
- Consider adding a CMS (like Sanity or Strapi) for easier content management in the future

---

*Document Version: 1.0*
*Last Updated: March 2026*
*Status: Implementation Ready*
