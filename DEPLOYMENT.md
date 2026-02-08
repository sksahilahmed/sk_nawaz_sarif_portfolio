# Deployment Guide

## Quick Start - Local Development

### 1. Open Directly in Browser
- Navigate to the project folder
- Double-click `index.html`
- Website opens in your default browser

### 2. Using Local Server (Recommended)

#### Python
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

#### Node.js
```bash
# Using http-server
npx http-server

# Using live-server
npx live-server
```

#### VS Code Live Server
1. Install "Live Server" extension by Ritwick Dey
2. Right-click `index.html`
3. Select "Open with Live Server"

---

## Deploy to GitHub Pages

### Prerequisites
- GitHub account
- Git installed on your computer

### Steps

1. **Create GitHub Repository**
   - Go to github.com
   - Click "New Repository"
   - Name: `sk-nawaz-portfolio` (or your choice)
   - Initialize with README

2. **Clone Repository**
   ```bash
   git clone https://github.com/YOUR-USERNAME/sk-nawaz-portfolio.git
   cd sk-nawaz-portfolio
   ```

3. **Add Files**
   ```bash
   # Copy all portfolio files to the cloned folder
   git add .
   git commit -m "Initial portfolio commit"
   git push origin main
   ```

4. **Enable GitHub Pages**
   - Go to repository Settings
   - Scroll to "Pages" section
   - Select "main" branch as source
   - Click "Save"
   - Wait 1-2 minutes for deployment
   - Access at: `https://YOUR-USERNAME.github.io/sk-nawaz-portfolio`

---

## Deploy to Netlify

### Easy Method - Connect GitHub

1. **Sign up** at https://app.netlify.com
2. Click "New site from Git"
3. Select GitHub and authorize
4. Choose your repository
5. Ensure build settings are correct:
   - Base directory: (leave empty)
   - Publish directory: (leave empty)
6. Click "Deploy site"
7. Your site is live! Netlify provides a custom URL

### Custom Domain (Optional)
1. In Netlify dashboard, go to Site settings
2. Click "Change site name"
3. Enter desired subdomain
4. Or add custom domain under "Domain settings"

---

## Deploy to Vercel

### Steps

1. **Sign up** at https://vercel.com
2. Click "New Project"
3. Import your GitHub repository
4. Configure project settings (defaults are fine)
5. Click "Deploy"
6. Get automatic preview and production URLs

---

## Deploy to Surge (Simple Alternative)

1. **Install Surge**
   ```bash
   npm install --global surge
   ```

2. **Deploy**
   ```bash
   surge
   # Follow prompts to enter email and password
   ```

3. Your site is live on surge.sh!

---

## Traditional Web Hosting (cPanel/FTP)

1. **Get hosting account** (GoDaddy, Bluehost, etc.)
2. **Connect via FTP**
   - Use FileZilla or cPanel File Manager
   - Upload all files to `public_html` folder
3. **Ensure index.html is in root**
4. **Visit your domain**

---

## Domain Setup (Optional)

### Register Domain
- Namecheap.com
- GoDaddy
- Domain.com
- Google Domains

### Point Domain to Website

**For GitHub Pages:**
```
Add A records:
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153

Add CNAME:
www → YOUR-USERNAME.github.io
```

**For Netlify:**
- Usually automatic through Netlify dashboard
- Or use Netlify nameservers

---

## Performance Optimization Before Deploy

1. **Compress Images**
   - TinyPNG, ImageOptim, or online compressors
   - Save to `assets/images/`

2. **Minify Files** (if needed)
   - Use online minifiers
   - Or set up build tools

3. **Test Performance**
   - Google PageSpeed Insights
   - GTmetrix
   - WebPageTest

4. **SEO Check**
   - Google Search Console
   - Bing Webmaster Tools

---

## Post-Deployment Checklist

- [ ] Test on multiple browsers (Chrome, Firefox, Safari, Edge)
- [ ] Test on mobile devices
- [ ] Verify all links work
- [ ] Check contact form functionality
- [ ] Verify download links (Resume)
- [ ] Test navigation menu
- [ ] Check animations and scrolling
- [ ] Verify social media links
- [ ] Test form validation
- [ ] Check page load speed
- [ ] Set up Google Analytics (optional)
- [ ] Submit to Google Search Console
- [ ] Add to Bing Webmaster Tools

---

## Troubleshooting

### Site Not Loading
- Check file paths are correct
- Ensure all CSS/JS files are included
- Clear browser cache (Ctrl+Shift+Delete)
- Check browser console for errors (F12)

### Styles Not Applying
- Verify CSS file path in HTML
- Clear browser cache
- Check for conflicting CSS
- Use developer tools to inspect elements

### Form Not Working
- Contact form sends data client-side (currently)
- To enable email delivery, set up backend or use Formspree
- Check browser console for JavaScript errors

### Images Not Showing
- Verify image paths
- Check file extensions match
- Ensure images are in correct folder
- Use absolute paths if relative paths fail

### Mobile Layout Issues
- Check viewport meta tag is present
- Test on actual devices
- Use Chrome DevTools mobile emulation
- Clear browser cache

---

## Setup Email Form

### Using Formspree (Recommended)

1. Go to https://formspree.io
2. Create free account
3. Create new form
4. Get your form ID
5. Update form in HTML:
   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```

### Using EmailJS

1. Visit https://www.emailjs.com
2. Create account
3. Get Service ID and Template ID
4. Add to main.js and test

---

## SSL Certificate

Most platforms provide free SSL:
- GitHub Pages: ✅ Automatic
- Netlify: ✅ Automatic
- Vercel: ✅ Automatic
- Surge: ✅ Automatic
- Traditional hosting: Usually available for small fee

---

## Analytics Setup

### Google Analytics

1. Go to google.com/analytics
2. Create property for your website
3. Get measurement ID
4. Add to HTML (before closing </head>):
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'GA_MEASUREMENT_ID');
   </script>
   ```

---

## Monitoring & Maintenance

### Regular Checks
- Monitor website uptime (UptimeRobot)
- Check broken links (Dead Link Checker)
- Monitor page speed (Google PageSpeed)
- Review analytics (Google Analytics)

### Updates
- Update Google Fonts if needed
- Keep content current
- Fix broken links promptly
- Update contact information

### Backup
- Keep local copy of files
- Regular version control commits
- Test deployment periodically

---

## Get Help

- Check browser console for errors (F12)
- Verify file structure matches README
- Review deployment platform documentation
- Test locally before deploying

**Happy deploying!** 🚀
