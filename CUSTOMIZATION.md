# Customization Guide

This guide will help you personalize the portfolio for your specific needs.

## 🎨 Branding & Colors

### Change Color Scheme

Edit `tailwind.config.js` to modify colors:

```js
colors: {
  'aurora-blue': '#YOUR_BLUE',
  'aurora-purple': '#YOUR_PURPLE',
  'aurora-pink': '#YOUR_PINK',
  'aurora-cyan': '#YOUR_CYAN',
}
```

### Change Font

Edit `src/app/layout.tsx`:

```tsx
import { YourFont } from 'next/font/google';

const yourFont = YourFont({
  subsets: ['latin'],
  variable: '--font-custom',
});
```

Then update `tailwind.config.js`:

```js
fontFamily: {
  'sans': ['var(--font-custom)', 'system-ui'],
}
```

## 📝 Personal Information

### Update Profile Name

1. **Navigation** - `src/components/layout/Navigation.tsx`
   ```tsx
   <div className="text-2xl font-bold">YN</div> // Change initials/logo
   ```

2. **Hero Section** - `src/components/sections/Hero.tsx`
   ```tsx
   <h1 className="heading-1">Your Name</h1>
   const fullText = 'Your Title | Your Specialty';
   ```

3. **Footer** - `src/components/layout/Footer.tsx`
   ```tsx
   <h3>Your Name</h3>
   ```

### Update Social Links

Edit `src/utils/constants.ts`:

```ts
export const SOCIAL_LINKS = [
  {
    label: 'GitHub',
    url: 'https://github.com/yourusername',
    // ...
  },
  // Add more social links
];
```

### Update Contact Information

Edit `src/utils/constants.ts`:

```ts
export const CONTACT_INFO = {
  email: 'your.email@example.com',
  phone: '+1 (555) 123-4567',
  location: 'Your City, Country',
  timezone: 'your timezone',
};
```

## 🖼️ Profile Image

1. Replace placeholder image in `public/` folder
2. Update Hero section `src/components/sections/Hero.tsx`:

```tsx
<img src="/your-profile.jpg" alt="Your Name" />
```

3. Recommended size: 400x400px, JPG/PNG format

## 📄 Resume

1. Add your resume PDF to `public/resume.pdf`
2. Update download link in Navigation:

```tsx
href="/resume.pdf"
download="Your_Name_Resume.pdf"
```

## 🎯 Section Content

### About Section

Edit `src/components/sections/About.tsx`:

```tsx
const aboutItems = [
  {
    icon: GraduationCap,
    title: 'Your Section',
    description: 'Your description here',
  },
  // ...
];
```

### Skills Section

Edit `src/components/sections/Skills.tsx`:

```ts
const skillCategories = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React', level: 95 },
      { name: 'Your Skill', level: 90 },
      // ...
    ],
  },
  // ...
];
```

### Projects Section

Edit `src/components/sections/Projects.tsx`:

```ts
const projects = [
  {
    id: 1,
    title: 'Your Project',
    description: 'Your project description',
    longDescription: 'Detailed description',
    image: 'your-image-url.jpg',
    techs: ['Tech1', 'Tech2', 'Tech3'],
    github: 'https://github.com/yourusername/project',
    live: 'https://your-project.com',
    featured: true,
  },
  // ...
];
```

### Experience Section

Edit `src/components/sections/Experience.tsx`:

```ts
{
  period: 'Jan 2024 - Present',
  title: 'Your Title',
  company: 'Company Name',
  description: 'Your description',
  highlights: ['Achievement 1', 'Achievement 2'],
}
```

### Certifications Section

Edit `src/components/sections/Certifications.tsx`:

```ts
{
  id: 1,
  name: 'Your Certification',
  issuer: 'Issuing Organization',
  date: 'Month Year',
  credentialId: 'ID-123456',
  credentialUrl: 'https://verify-link.com',
  skills: ['Skill 1', 'Skill 2'],
  image: 'https://cert-image-url.jpg',
}
```

### GitHub Section

Edit `src/components/sections/GitHub.tsx`:

```ts
const repositories = [
  {
    name: 'Your Repo',
    description: 'Description',
    stars: 1000,
    forks: 100,
    language: 'TypeScript',
    url: 'https://github.com/yourusername/repo',
    topics: ['topic1', 'topic2'],
  },
  // ...
];
```

## 🎬 Animations

### Adjust Animation Speed

Edit `src/utils/constants.ts`:

```ts
export const ANIMATION_CONFIG = {
  duration: {
    fast: 0.3,
    normal: 0.6,
    slow: 0.9,
    verySlow: 1.2,
  },
};
```

### Disable Specific Animations

Edit component and remove animation props:

```tsx
// Before
<motion.div animate={{ y: 20 }} transition={{ duration: 0.5 }}>

// After (static)
<div>
```

### Customize Loading Screen

Edit `src/components/animations/LoadingScreen.tsx`:

```tsx
// Change animation duration
initial={{ scale: 0.5, opacity: 0 }}
animate={{ scale: 1, opacity: 1 }}
transition={{ duration: 0.6 }} // Change this
```

## 📱 Responsiveness

### Test Mobile View

```bash
npm run dev
# Open DevTools (F12) -> Device toolbar
```

### Adjust Breakpoints

Edit `tailwind.config.js`:

```js
screens: {
  'sm': '640px',
  'md': '768px',
  'lg': '1024px',
  'xl': '1280px',
  '2xl': '1536px',
}
```

## ⚙️ Configuration

### Site Metadata

Edit `src/app/layout.tsx`:

```tsx
export const metadata: Metadata = {
  title: 'Your Title',
  description: 'Your description',
  authors: [{ name: 'Your Name' }],
};
```

### Site Config

Edit `src/utils/constants.ts`:

```ts
export const SITE_CONFIG = {
  title: 'Your Portfolio',
  description: 'Your description',
  author: 'Your Name',
  url: 'https://your-domain.com',
};
```

## 🔗 Links & Navigation

### Add Navigation Item

Edit `src/utils/constants.ts`:

```ts
export const NAVIGATION_ITEMS = [
  { label: 'New Section', href: '#new-section' },
  // ...
];
```

### Update External Links

Edit `src/utils/constants.ts`:

```ts
export const EXTERNAL_LINKS = {
  resume: '/your-resume.pdf',
  github: 'https://github.com/yourprofile',
  linkedin: 'https://linkedin.com/in/yourprofile',
};
```

## 🎯 SEO Optimization

### Meta Tags

Edit `src/app/layout.tsx`:

```tsx
export const metadata: Metadata = {
  title: 'Your Portfolio - Your Title',
  description: 'Your SEO description (160 chars)',
  keywords: ['Your', 'Keywords', 'Here'],
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Your Portfolio',
    description: 'Your description',
    url: 'https://your-portfolio.com',
    images: [{ url: '/og-image.jpg' }],
  },
};
```

### Structured Data

Add to `src/app/layout.tsx`:

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Your Name',
      url: 'https://your-portfolio.com',
      jobTitle: 'Your Title',
    }),
  }}
/>
```

## 🚀 Deployment Configuration

### Update Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_GA_ID=your-google-analytics-id
```

### Update Next.js Config

Edit `next.config.js`:

```js
const nextConfig = {
  images: {
    domains: ['your-image-domain.com'],
  },
  redirects: async () => [
    {
      source: '/old-page',
      destination: '/',
      permanent: true,
    },
  ],
};
```

## 🎨 Custom CSS

Add custom styles to `src/styles/globals.css`:

```css
/* Your custom animations */
@keyframes yourAnimation {
  0% { /* start */ }
  100% { /* end */ }
}

/* Your custom utilities */
@layer utilities {
  .your-class {
    /* your styles */
  }
}
```

## 🔒 Security

### Environment Variables

Keep sensitive data in `.env.local` and never commit to Git:

```env
# Good - in .env.local
DATABASE_URL=your_secret_url

# Bad - in code
const url = 'your_secret_url';
```

### Update .gitignore

Ensure `.env.local` is in `.gitignore`

## 📊 Analytics

### Add Google Analytics

1. Get your GA ID from Google Analytics
2. Update script in `src/app/layout.tsx`:

```tsx
<script async src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} />
<script>
  {`window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${gaId}');`}
</script>
```

## 📧 Contact Form

### Setup Email Service

Update `src/components/sections/Contact.tsx`:

```tsx
const handleSubmit = async (e: React.FormEvent) => {
  // Call your email service API
  const response = await fetch('/api/send-email', {
    method: 'POST',
    body: JSON.stringify(formData),
  });
};
```

## ✅ Pre-Launch Checklist

- [ ] Update all personal information
- [ ] Add profile picture
- [ ] Update all project details
- [ ] Add your resume
- [ ] Update social links
- [ ] Check responsiveness on mobile
- [ ] Test all links work
- [ ] Add your domain
- [ ] Setup analytics
- [ ] Run Lighthouse audit
- [ ] Deploy to production

## 🆘 Getting Help

- Check original README.md
- Review component source code
- Check Next.js documentation
- Review Tailwind CSS docs
