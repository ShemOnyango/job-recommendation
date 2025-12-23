# Kenya Job Automation Risk Analyzer

A modern web application that analyzes automation risks for Kenyan careers and recommends personalized upskilling courses.

## 🚀 Features

- **Job Search**: Real-time search across 44+ Kenyan career fields
- **Risk Analysis**: Automation risk scores with visual dashboards
- **Workforce Demographics**: Gender distribution and employment statistics
- **Smart Course Recommendations**: AI-powered course matching based on career field and risk level
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Production Ready**: Optimized build with best practices

## 📋 Prerequisites

- Node.js 16+ ([Download](https://nodejs.org/))
- npm or yarn package manager
- Git

## 🛠️ Installation

### Step 1: Clone or Extract Project

```bash
cd kenya-job-automation-analyzer
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs all required packages:

- React 18.3
- Vite (build tool)
- Tailwind CSS (styling)
- Lucide React (icons)

### Step 3: Setup Environment

Create `.env` file in project root:

```bash
cp .env.example .env
```

Or manually create `.env` with:

```
VITE_API_URL=https://api.predictiveanalytics.co.ke
VITE_MASTERCLASS_URL=https://masterclass.predictiveanalytics.co.ke
VITE_JOBS_URL=https://jobs.predictiveanalytics.co.ke
VITE_4IR_CLUB_URL=https://4irclub.predictiveanalytics.co.ke
```

## 🎯 Running Locally

### Development Server

```bash
npm run dev
```

Opens at `http://localhost:3000` automatically

### Build for Production

```bash
npm run build
```

Creates optimized production build in `dist/` folder

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
kenya-job-automation-analyzer/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation component
│   │   ├── SearchBar.jsx       # Job search input
│   │   ├── RiskDashboard.jsx   # Risk metrics display
│   │   ├── CourseRecommendations.jsx  # Course cards
│   │   └── Footer.jsx          # Footer with links
│   ├── data/
│   │   ├── kenyanJobs.js       # Job data
│   │   └── courses.js          # Course catalog
│   ├── utils/
│   │   └── courseMatching.js   # Matching algorithm
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # Entry point
│   └── index.css               # Styles
├── public/
│   ├── index.html              # HTML template
│   └── favicon.svg             # Logo
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS config
├── package.json                # Dependencies
└── README.md                   # This file
```

## 🚢 Deployment

### Option 1: Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

Follow prompts. Auto-deploys on git push.

### Option 2: Netlify

```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

Or connect GitHub repo in Netlify dashboard.

### Option 3: Traditional Server

1. Build project: `npm run build`
2. Upload `dist/` folder to server
3. Configure server to serve `index.html` for all routes
4. Set 404 pages to serve `index.html`

**Nginx Configuration:**

```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

**Apache Configuration:**

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

### Option 4: Docker Deployment

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=0 /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:

```bash
docker build -t kenya-job-analyzer .
docker run -p 80:80 kenya-job-analyzer
```

## 🔧 Development Tips

### Add New Job Field

Edit `src/data/kenyanJobs.js`:

```javascript
{
  id: 45,
  area: "Your Field",
  total: 50000,
  male: 30000,
  female: 20000,
  risk: 35
}
```

### Add New Course

Edit `src/data/courses.js`:

```javascript
{
  id: 20,
  title: "Your Course",
  link: "https://your-link.com",
  description: "Course description",
  category: "Technical",
  keywords: ["keyword1", "keyword2"]
}
```

### Adjust Matching Algorithm

Edit `src/utils/courseMatching.js` to customize course recommendations

### Update Links

Update all social media and navigation links in:

- `src/components/Header.jsx`
- `src/components/Footer.jsx`

## 📊 Data Files

### Kenyan Jobs Data

- 44 career fields
- Automation risk scores (1-95%)
- Gender distribution
- Workforce statistics

### Courses Catalog

- 19 courses across 3 categories
- Detailed descriptions
- Keyword-based matching
- Direct enrollment links

## 🎨 Customization

### Color Scheme

Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        /* your colors */
      }
    }
  }
}
```

### Animations

Modify keyframes in `src/index.css`:

```css
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
```

## 🔐 Security

- All external links open in new tabs with `rel="noopener noreferrer"`
- No sensitive data stored in client
- HTTPS recommended for production
- Environment variables for API endpoints

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## 🐛 Troubleshooting

### Port Already in Use

```bash
npm run dev -- --port 3001
```

### Module Not Found

```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors

```bash
npm run build -- --debug
```

## 📞 Support & Integration

- **Documentation**: https://predictiveanalyticslab.ai/
- **Courses**: https://predictiveanalyticslab.ai/data-science-courses/
- **Contact**: https://predictiveanalyticslab.ai/retail-analytics-masterclass/#contact

## 🔗 External Links

- **Main Site**: https://predictiveanalyticslab.ai/
- **Masterclass Platform**: https://masterclass.predictiveanalytics.co.ke
- **Job Portal**: https://jobs.predictiveanalytics.co.ke
- **4IR Club**: https://4irclub.predictiveanalytics.co.ke

### Social Media

- Twitter: https://x.com/PredictiveLabKe
- LinkedIn: https://www.linkedin.com/company/predictive-analytics-lab/
- Facebook: https://www.facebook.com/predictiveanalyticske
- Instagram: https://www.instagram.com/predictiveanalyticslabkenya/

## 📄 License

© 2024 Predictive Analytics Lab. All rights reserved.

## 🤝 Contributing

For updates or improvements, please contact the Predictive Analytics Lab team.

## ✅ Production Checklist

- [ ] All environment variables configured
- [ ] Build runs successfully: `npm run build`
- [ ] Test on mobile devices
- [ ] SEO meta tags verified
- [ ] Social media links working
- [ ] Course links functional
- [ ] Analytics configured (if needed)
- [ ] SSL certificate installed
- [ ] CDN configured (optional)
- [ ] Backup created
- [ ] Error logging configured

## 🎓 Getting Started with Deployment

1. **Local Testing**: `npm run dev` and test thoroughly
2. **Build**: `npm run build`
3. **Preview**: `npm run preview`
4. **Deploy**: Use Vercel, Netlify, or traditional server
5. **Monitor**: Check error logs and user analytics

---

**Last Updated**: 2024
**Version**: 1.0.0
**Status**: Production Ready ✅
