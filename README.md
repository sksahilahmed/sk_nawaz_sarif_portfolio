# SK Nawaz Sarif - Professional Portfolio Website

A modern, responsive, and professional personal portfolio website for a B.Pharm graduate specializing in pharmaceutical production and tablet manufacturing.

## 📋 Features

### Design & UX
- **Modern & Professional Design** - Clean, minimal aesthetic with professional layout
- **Fully Responsive** - Mobile-first design that works perfectly on all devices
- **Smooth Animations** - Subtle hover effects and scroll animations throughout
- **Pharmaceutical Theme** - Pharma-themed visual elements (pills, test tubes, beakers)
- **Accessibility** - Semantic HTML, keyboard navigation, and accessibility support

### Sections Included
1. **Navigation Bar** - Sticky navbar with smooth scroll navigation
2. **Hero Section** - Eye-catching introduction with CTA buttons
3. **About Me** - Professional summary with key highlights
4. **Education** - Educational background with details
5. **Experience** - Timeline of industrial training and work experience
6. **Skills** - Comprehensive skill assessment with progress bars
7. **Contact** - Contact information and working contact form
8. **Footer** - Professional footer with social links

### Interactive Features
- ✅ Contact form with client-side validation
- ✅ Mobile menu toggle
- ✅ Scroll animations and transitions
- ✅ Active navigation tracking
- ✅ Smooth page scrolling
- ✅ Form error handling and feedback
- ✅ Loading states and status messages

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No server or build tools required - works locally out of the box

### Installation

1. **Clone or download the repository**
   ```bash
   git clone https://github.com/your-username/sk-nawaz-portfolio.git
   cd sk-nawaz-portfolio
   ```

2. **Open in browser**
   - Simply double-click `index.html` to open in default browser
   - Or use a local server for better experience:

   **Using Python 3:**
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`

   **Using Node.js (http-server):**
   ```bash
   npx http-server
   ```

   **Using Live Server (VS Code):**
   - Install "Live Server" extension
   - Right-click `index.html` → "Open with Live Server"

## 📁 Project Structure

```
sk-nawaz-portfolio/
├── index.html              # Main HTML file
├── styles/
│   ├── main.css           # Main styles & animations
│   └── responsive.css     # Mobile-first responsive design
├── js/
│   └── main.js            # JavaScript functionality
├── assets/
│   ├── images/            # Image folder (placeholder images)
│   ├── icons/             # Icon folder
│   └── resume.pdf         # Resume file (to be added)
├── README.md              # This file
└── .gitignore            # Git ignore file
```

## 🎨 Design System

### Color Palette
- **Primary**: #0066cc (Blue) - Main brand color
- **Secondary**: #00c9a7 (Teal) - Accent color
- **Background**: #ffffff (White) - Light, clean background
- **Text**: #1a1a1a (Dark Gray) - High contrast for readability
- **Pharma Elements**: Pills 💊, Test tubes 🧪, Beakers ⚗️

### Typography
- **Headings**: Poppins (Bold, impactful)
- **Body**: Inter (Clean, readable)
- Both from Google Fonts

### Responsive Breakpoints
- **Desktop**: 1024px+
- **Tablet**: 768px - 1023px
- **Mobile**: 480px - 767px
- **Small Mobile**: < 480px

## 📝 Customization

### Update Personal Information
Edit `index.html` and replace:
- Name and title in hero section
- Contact information (phone, email)
- Education details
- Experience descriptions
- Skills and expertise
- Social media links

### Modify Colors
In `styles/main.css`, update CSS variables:
```css
:root {
    --primary-color: #0066cc;
    --secondary-color: #00c9a7;
    --accent-color: #ff6b6b;
    /* ... more colors ... */
}
```

### Add Profile Image
1. Add your image to `assets/images/`
2. Replace the emoji profile icon with:
   ```html
   <img src="assets/images/profile.jpg" alt="Profile Picture" class="profile-photo">
   ```

### Add Resume
1. Place your resume PDF in `assets/` folder
2. Update the download link in hero section

## 🌐 Deployment

### GitHub Pages (Free)
1. Create a GitHub repository
2. Push all files to main branch
3. Go to repository settings → Pages
4. Select main branch as source
5. Your site will be live at `https://username.github.io/repo-name`

### Netlify (Free)
1. Sign up at netlify.com
2. Connect GitHub repository
3. Deploy automatically

### Vercel (Free)
1. Sign up at vercel.com
2. Import GitHub repository
3. One-click deployment

### Traditional Hosting
1. Upload all files via FTP to your web server
2. Ensure `index.html` is in root directory
3. Visit your domain

## 📧 Contact Form Setup

The contact form currently shows success/error messages client-side. To send actual emails:

### Option 1: Using Formspree
1. Create account at https://formspree.io
2. Update form action in HTML:
   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```

### Option 2: Using EmailJS
1. Create account at https://www.emailjs.com
2. Add EmailJS script and update main.js

### Option 3: Backend Server
Implement a backend endpoint and update the form submission in `js/main.js`

## 🔍 SEO Optimization

- ✅ Semantic HTML structure
- ✅ Meta tags and descriptions
- ✅ Mobile-friendly design
- ✅ Fast loading times
- ✅ Proper heading hierarchy
- ✅ Image alt text (add as needed)

### Enhance SEO Further:
1. Add more descriptive meta tags
2. Create sitemap.xml
3. Add robots.txt
4. Optimize image sizes
5. Submit to Google Search Console

## ♿ Accessibility Features

- ✅ Semantic HTML elements
- ✅ ARIA labels and roles
- ✅ Keyboard navigation support
- ✅ Color contrast compliance
- ✅ Focus indicators
- ✅ Screen reader friendly
- ✅ Alt text for images

## 🚀 Performance Optimization

- Minified CSS and JS
- Optimized images
- CSS animations (GPU accelerated)
- Lazy loading support
- Efficient media queries
- Debounced scroll events

## 🐛 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ⚠️ IE 11 (limited support)

## 📱 Mobile Testing

Test on actual devices or use:
- Chrome DevTools (F12)
- Firefox Developer Tools (F12)
- Safari Web Inspector
- BrowserStack (free trial)
- Responsively App

## 💡 Features to Consider Adding

- Dark mode toggle
- Blog/Articles section
- Project portfolio section
- Testimonials carousel
- Download CV functionality
- Social media integration
- Newsletter signup
- Multi-language support

## 📄 License

This portfolio website is created for personal use. Feel free to customize and deploy!

## 🤝 Contributing

If you find any issues or want to suggest improvements:
1. Create an issue
2. Fork the repository
3. Create a feature branch
4. Submit a pull request

## 📧 Contact

**SK Nawaz Sarif**
- Email: sarifnawaz33@gmail.com
- Phone: +91 8114368749

## 🙏 Acknowledgments

- Google Fonts for typography
- Inspiration from modern portfolio designs
- Created with ❤️ for pharmaceutical professionals

---

**Last Updated**: February 2025
**Version**: 1.0.0

For questions or support, feel free to reach out!
