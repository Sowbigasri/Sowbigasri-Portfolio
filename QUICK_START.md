# Quick Start Guide

Get your premium portfolio up and running in 5 minutes!

## ⚡ Quick Setup

### Step 1: Install Dependencies (1 min)

```bash
cd portfolio
npm install
```

### Step 2: Run Development Server (1 min)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Step 3: Essential Customizations (2 min)

#### Update Your Name

1. **Hero Section** - `src/components/sections/Hero.tsx`
   ```tsx
   <h1 className="heading-1 text-gradient">Your Name</h1>
   ```

2. **Navigation** - `src/components/layout/Navigation.tsx`
   ```tsx
   <div className="text-2xl font-bold">YN</div>  // Your initials
   ```

3. **Footer** - `src/components/layout/Footer.tsx`
   ```tsx
   <h3>YourName</h3>
   ```

#### Add Your Profile Photo

1. Save image to `public/profile.jpg` (recommended: 400x400px)
2. Update Hero section to use real image

#### Update Contact Information

Edit `src/utils/constants.ts`:

```ts
export const CONTACT_INFO = {
  email: 'your@email.com',
  phone: '+1 (555) 123-4567',
  location: 'Your City, Country',
};
```

### Step 4: Personalize Content (2 min)

Replace placeholder content:

- ✏️ About bio - `src/components/sections/About.tsx`
- 🎯 Skills - `src/components/sections/Skills.tsx`
- 📦 Projects - `src/components/sections/Projects.tsx`
- 💼 Experience - `src/components/sections/Experience.tsx`
- 🏆 Achievements - `src/components/sections/Achievements.tsx`
- 🔗 Social Links - `src/utils/constants.ts`

## 🎨 Minimal Customization Template

For the quickest setup, update these key areas:

### `src/components/sections/Hero.tsx`
```tsx
const fullText = 'Your Title | Your Specialty';

// Update buttons
<motion.button>Download Resume</motion.button>
```

### `src/components/sections/Projects.tsx`
```ts
const projects = [
  {
    id: 1,
    title: 'Your Project',
    description: 'Project description',
    image: 'https://your-image-url.jpg',
    techs: ['Tech1', 'Tech2'],
    github: 'https://github.com/yourrepo',
    live: 'https://your-live-link.com',
  },
  // Add your projects
];
```

### `src/utils/constants.ts`
```ts
export const SOCIAL_LINKS = [
  { label: 'GitHub', url: 'https://github.com/yourprofile' },
  { label: 'LinkedIn', url: 'https://linkedin.com/in/yourprofile' },
  // Update your links
];
```

## 🚀 Deployment (1 min)

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

That's it! Your portfolio is live!

### Deploy to Netlify

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=.next
```

### Deploy to Your Server

```bash
npm run build
npm start
```

## ✅ Pre-Deployment Checklist

```
✓ Updated name and email
✓ Added profile photo
✓ Updated all social links
✓ Reviewed all sections for accuracy
✓ Tested on mobile device
✓ Ran npm run build (no errors)
✓ Updated metadata in layout.tsx
```

## 📁 File Structure Reference

Quick reference for what to edit:

```
src/
├── components/
│   ├── sections/
│   │   ├── Hero.tsx          ← Name, image, intro
│   │   ├── About.tsx         ← Bio, education
│   │   ├── Skills.tsx        ← Your skills
│   │   ├── Projects.tsx      ← Your projects
│   │   ├── Experience.tsx    ← Work history
│   │   ├── GitHub.tsx        ← Repo links
│   │   ├── Contact.tsx       ← Contact form
│   │   └── ...
│   └── layout/
│       ├── Navigation.tsx    ← Navigation items
│       └── Footer.tsx        ← Footer links
└── utils/
    └── constants.ts         ← All text data
```

## 🎯 Common Customizations

### Change Primary Color

Edit `tailwind.config.js`:

```js
colors: {
  'aurora-blue': '#YOUR_COLOR',
}
```

### Add/Remove Sections

Edit `src/app/page.tsx`:

```tsx
<Hero />
<About />
<Skills />
// Comment out sections you don't need
```

### Update Navigation Menu

Edit `src/utils/constants.ts`:

```ts
export const NAVIGATION_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Your Section', href: '#your-section' },
  // Add/remove items
];
```

## 🔗 Set Up Contact Form

### Option 1: Using Formspree (Easy)

1. Go to [formspree.io](https://formspree.io)
2. Create form and get endpoint
3. Update `Contact.tsx` to use endpoint

### Option 2: Using Email Service

Update `src/app/api/contact/route.ts` with your email service (SendGrid, Mailgun, etc.)

## 🎯 Next Steps

1. **Get Domain** - Use Vercel, Netlify, or your own domain
2. **Add Resume** - Save PDF to `public/resume.pdf`
3. **Connect Social** - Update all social media links
4. **Write Content** - Fill in all sections with your info
5. **Deploy** - Push to production

## ❓ Common Issues

### Port Already in Use
```bash
npm run dev -- -p 3001
```

### Build Error
```bash
rm -rf .next
npm run build
```

### Changes Not Showing
- Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- Clear `.next` folder and rebuild

## 📚 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [TypeScript](https://www.typescriptlang.org/)

## 🎓 Full Documentation

For detailed customization:
- See `CUSTOMIZATION.md` for comprehensive guide
- See `README.md` for complete documentation

---

**Done! Your portfolio is ready to customize. Start with the Hero section and go from there.** 🚀
