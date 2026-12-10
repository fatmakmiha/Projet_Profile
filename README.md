# Fatma Kmiha - Personal Portfolio Website

A modern, responsive personal portfolio website built with HTML5, CSS3, and Vanilla JavaScript. Features an interactive "Who Knows Our Class Best?" quiz and dark/light mode toggle.

## 📁 Project Structure

```
portfolio/
│
├── index.html          # Main HTML file with all sections
├── style.css           # CSS styling with animations and responsive design
├── script.js           # JavaScript for interactivity and quiz logic
├── detail.css          # Shared styling for detail pages
│
├── experiences/
│   ├── detail.html     # Internship detail page
│   ├── detail.js       # Internship detail content and GitHub links
│   └── screenshots/    # (optional) folder kept for future images
│
├── projects/
│   ├── detail.html     # Project detail page
│   └── detail.js       # Project detail content and GitHub links
│
├── assets/
│   ├── logo.svg        # Navbar logo/icon
│   ├── profile*.jpeg   # Profile photos used in the hero gallery
│   └── cv.pdf          # Your CV document (add your PDF)
│
└── README.md           # This file
```

## 🚀 How to Launch the Website Locally

### Option 1: Using VS Code with Live Server (Recommended)

1. **Install VS Code**
   - Download and install Visual Studio Code from: https://code.visualstudio.com/

2. **Install Live Server Extension**
   - Open VS Code
   - Go to Extensions (Ctrl+Shift+X)
   - Search for "Live Server"
   - Install the extension by Ritwick Dey

3. **Open the Project**
   - Open VS Code
   - Go to File → Open Folder
   - Select the `projet_cv` folder

4. **Launch Live Server**
   - Right-click on `index.html`
   - Select "Open with Live Server"
   - The website will open in your default browser at `http://127.0.0.1:5500`

### Option 2: Direct File Opening

Simply double-click `index.html` to open it in your browser. However, some features may not work perfectly without a local server.

## 📝 Customization Guide

### Update Personal Information

1. **Profile Photo**
   - Replace `assets/profile.jpg` with your actual photo
   - Recommended size: 350x350px

2. **CV Download**
   - Place your CV PDF in the `assets/` folder
   - Name it `cv.pdf`
   - The "Download CV" button will automatically work

3. **Contact Information**
   - Open `index.html`
   - Find the Contact section (around line 330)
   - Replace the placeholder email: `your.email@example.com`
   - Replace the placeholder LinkedIn URL: `https://linkedin.com/in/yourprofile`
   - GitHub is already set to `https://github.com/fatmakmiha`

### Add Your Projects

1. Add the project card in `index.html` (Projects section)
2. Add the project content and links in `projects/detail.js`
3. Use `projects/detail.html?project=your-slug` as the card link

### Add More Quiz Questions

1. Open `script.js`
2. Find the `quizQuestions` object (around line 44)
3. Add new question objects following the same format:
```javascript
{
    question: "Your question here?",
    answers: ["Option A", "Option B", "Option C", "Option D"],
    correct: 0 // Index of correct answer (0 for A, 1 for B, etc.)
}
```

## ✨ Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Dark/Light Mode**: Toggle between themes with persistence
- **FR/EN Language Toggle**: Switch between French and English with persistence
- **Experience Detail Pages**: Click an internship card to open a dedicated page with details and GitHub links
- **Project Detail Pages**: Click a project card to open a dedicated page with description, features, and links
- **Smooth Scrolling**: Navigation links scroll smoothly to sections
- **Interactive Quiz**: "Who Knows Our Class Best?" — 10 class questions with Kahoot-style colored answers
- **Contact Form Validation**: JavaScript form validation
- **Animations**: Fade-in effects and hover animations
- **Back to Top Button**: Quick navigation to the top of the page
- **Mobile Menu**: Hamburger menu for mobile devices

## 🎨 Color Palette

- **Primary**: #7F1D1D (Burgundy)
- **Secondary**: #BE123C (Crimson)
- **Background**: #FFF5F5 (Soft Rose White)
- **Text**: #3B1F24 (Deep Wine)
- **White**: #FFFFFF

## 📱 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## 🔧 Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Flexbox, Grid, CSS Variables, Animations
- **Vanilla JavaScript**: No frameworks used

## 📄 License

This portfolio is for personal and professional use.

## 👤 Author

**Fatma Kmiha**
- Computer Engineering Student
- Junior Full Stack Developer

---

## 🐛 Troubleshooting

### Images not displaying
- Ensure your images are in the `assets/` folder
- Check that file names match exactly (case-sensitive)

### Quiz not working
- Check browser console for errors (F12)
- Ensure `script.js` is properly linked in `index.html`

### Dark mode not persisting
- Clear browser cache and cookies
- Check that localStorage is enabled in your browser

### Contact form not submitting
- This is a demo form. In production, you'll need to connect it to a backend service or use a service like Formspree.

## 📞 Support

If you encounter any issues or need help customizing the portfolio, feel free to reach out through the contact section on the website.
