# SnowHill HVAC Solutions Website

A professional, responsive website for SnowHill HVAC Solutions built with HTML, CSS, and JavaScript.

## 🚀 Quick Start

### Option 1: Open Directly
1. Navigate to the project folder
2. Double-click `index.html` to open in your browser

### Option 2: Local Server
```bash
# Using Python
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## 📁 Project Structure

```
/
├── index.html              # Homepage
├── about.html              # About page
├── projects.html           # Projects portfolio
├── assets/
│   ├── css/
│   │   └── main.css        # Custom styles
│   ├── js/
│   │   └── main.js         # JavaScript functionality
│   └── images/             # Image assets (add your images here)
│       ├── logo.png        # Company logo
│       ├── hero-hvac-system.jpg
│       ├── project-*.jpg    # Project images
│       └── team-*.jpg      # Team photos
├── robots.txt              # SEO robots file
├── sitemap.xml            # Site structure
└── README.md              # This file
```

## 🎨 Customization

### Colors
The website uses a custom color palette defined in each HTML file:
- **Brand Blue**: `#1e40af`
- **Accent Orange**: `#f59e0b` 
- **Cyan**: `#06b6d4`
- **Muted Gray**: `#6b7280`

### Content Updates

#### Homepage (index.html)
- Update hero section text in the `<h1>` and `<p>` tags
- Modify services in the "Our Services" section
- Update testimonials with real customer quotes
- Change contact information in footer

#### About Page (about.html)
- Update company story in the "Our Story" section
- Modify mission & values cards
- Update certifications and licenses
- Change team information

#### Projects Page (projects.html)
- Add/remove project cards in the grid
- Update project images in `assets/images/`
- Modify project descriptions and details
- Change filter categories if needed

### Images Required

Add these images to the `assets/images/` folder:

**Logo & Branding:**
- `logo.png` (recommended: 200x60px, PNG format)

**Homepage Images:**
- `hero-hvac-system.jpg` (recommended: 1200x600px)
- `about-team.jpg` (recommended: 800x600px)

**Project Images:**
- `project-commercial-1.jpg` through `project-commercial-3.jpg`
- `project-residential-1.jpg` through `project-residential-3.jpg`  
- `project-industrial-1.jpg` through `project-industrial-3.jpg`

**Team Photos (if using):**
- `team-john.jpg`
- `team-sarah.jpg`
- `team-mike.jpg`

## 🌐 Deployment

### Option 1: Vercel (Recommended)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Connect your GitHub repository
4. Deploy automatically

### Option 2: Netlify
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop your project folder
3. Get instant deployment

### Option 3: GitHub Pages
1. Create a GitHub repository
2. Push your files to the `main` branch
3. Go to Settings → Pages
4. Select "Deploy from a branch" → `main`
5. Your site will be live at `username.github.io/repository-name`

### Option 4: Any Static Host
Upload all files to any web hosting service that supports static files.

## 📱 Features

- **Responsive Design**: Mobile-first approach, works on all devices
- **Fast Loading**: Optimized for performance
- **SEO Friendly**: Meta tags, structured data, sitemap
- **Accessible**: WCAG compliant with proper semantic HTML
- **Modern**: Clean design with smooth animations
- **Interactive**: Project filtering, mobile menu, form validation

## 🛠️ Technical Details

- **HTML5**: Semantic markup
- **CSS3**: Custom styles with Tailwind CSS framework
- **JavaScript**: Vanilla JS for interactions
- **Fonts**: Inter font family from Google Fonts
- **Icons**: Heroicons SVG icons
- **No Build Process**: Pure HTML/CSS/JS, no compilation needed

## 📞 Contact Information

Update the following in all HTML files:
- Phone: `(555) 123-4567` → Your actual phone number
- Email: `info@snowhillhvac.com` → Your actual email
- Address: `123 Main Street, Your City, ST 12345` → Your actual address
- Website URL: `https://snowhillhvac.com` → Your actual domain

## 🔧 Maintenance

### Adding New Projects
1. Add new project card to `projects.html`
2. Include appropriate CSS classes (`commercial`, `residential`, or `industrial`)
3. Add corresponding image to `assets/images/`

### Updating Content
- All content is in HTML files - no database needed
- Use a text editor to modify content
- Test changes locally before deploying

### SEO Updates
- Update meta descriptions in `<head>` sections
- Modify `sitemap.xml` when adding new pages
- Update structured data in JSON-LD scripts

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Support

For questions or support, contact the development team or refer to the documentation.
